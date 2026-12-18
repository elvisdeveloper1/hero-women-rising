import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Icon from "../components/common/Icon";
import { useAuth } from "../context/AuthContext";
import { useSite } from "../context/SiteContext";
import { useToast } from "../context/toast";
import usePageMeta from "../hooks/usePageMeta";
import { adminApi } from "../lib/api";
import { SITE_PHOTO_LIBRARY } from "../data/sitePhotos";

const sections = [
  { id: "overview", label: "Overview", icon: "menu" },
  { id: "users", label: "Users", icon: "users" },
  { id: "messages", label: "Support messages", icon: "mail" },
  { id: "donations", label: "Donations", icon: "heart" },
  { id: "content", label: "Site content", icon: "book" },
  { id: "photos", label: "Gallery photos", icon: "camera" },
];

function Field({ label, value, onChange, multiline = false }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
        {label}
      </span>
      <Tag
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        rows={multiline ? 4 : undefined}
        className="block w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
      />
    </label>
  );
}

function Panel({ title, description, children }) {
  return (
    <section className="border border-ink/10 bg-white shadow-card">
      <div className="border-b border-ink/10 px-5 py-4 sm:px-6">
        <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
        {description && (
          <p className="mt-1 text-sm leading-6 text-ink/55">{description}</p>
        )}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export default function Admin() {
  usePageMeta({
    title: "Admin Console",
    description: "HWR-RW administrator console for users, content and photos.",
    path: "/admin",
  });

  const { user, logout } = useAuth();
  const { content, photos, setSiteData } = useSite();
  const { showToast } = useToast();

  const [activeSection, setActiveSection] = useState("overview");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [donations, setDonations] = useState([]);
  const [contentDraft, setContentDraft] = useState(null);
  const [photoDraft, setPhotoDraft] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingContent, setSavingContent] = useState(false);
  const [savingPhotos, setSavingPhotos] = useState(false);
  const [savingUserId, setSavingUserId] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);
  const [userDraft, setUserDraft] = useState({ name: "", email: "", role: "user", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    async function load(name, request) {
      try {
        return { name, status: "fulfilled", value: await request() };
      } catch (requestError) {
        return { name, status: "rejected", reason: requestError };
      }
    }

    Promise.all([
      load("content", () => adminApi.getContent()),
      load("photos", () => adminApi.getPhotos()),
      load("users", () => adminApi.listUsers()),
      load("messages", () => adminApi.getMessages()),
      load("donations", () => adminApi.getDonations()),
    ]).then((results) => {
      if (!active) return;

      const get = (name) => results.find((result) => result.name === name);
      const failures = [];

      const contentResult = get("content");
      if (contentResult?.status === "fulfilled") {
        setContentDraft(contentResult.value.content || content);
      } else if (contentResult) {
        failures.push("site content");
        setContentDraft((current) => current || content);
      }

      const photoResult = get("photos");
      if (photoResult?.status === "fulfilled") {
        const fromDb = (photoResult.value.photos || []).map((photo) => ({ ...photo, url: photo.url || "" }));
        const fallback = (photos || []).map((p, i) => ({ label: p.label || "", caption: p.caption || "", url: p.url || "", position: i }));
        setPhotoDraft(fromDb.length > 0 ? fromDb : fallback);
      } else if (photoResult) {
        failures.push("gallery photos");
        setPhotoDraft((current) => (current.length > 0 ? current : (photos || []).map((p, i) => ({ label: p.label || "", caption: p.caption || "", url: p.url || "", position: i }))));
      }

      const usersResult = get("users");
      if (usersResult?.status === "fulfilled") setUsers(usersResult.value.users || []);
      else failures.push("users");

      const messagesResult = get("messages");
      if (messagesResult?.status === "fulfilled") setMessages(messagesResult.value.messages || []);
      else failures.push("support messages");

      const donationsResult = get("donations");
      if (donationsResult?.status === "fulfilled") setDonations(donationsResult.value.donations || []);
      else failures.push("donations");

      if (failures.length > 0) {
        setError(`Some admin data could not load: ${failures.join(", ")}. Make sure the backend server and database are running.`);
      }
    }).finally(() => {
      if (active) setLoading(false);
    });

    return () => { active = false; };
  }, []);

  async function saveContent(event) {
    event.preventDefault();
    setSavingContent(true);
    setError("");
    try {
      const data = await adminApi.updateContent(contentDraft);
      setContentDraft(data.content);
      setSiteData({ content: data.content });
      showToast({ title: "Content saved", message: "Website text has been updated." });
    } catch (requestError) {
      setError(requestError.message);
      showToast({ title: "Could not save content", message: requestError.message, tone: "error" });
    } finally {
      setSavingContent(false);
    }
  }

  async function savePhotos(event) {
    event.preventDefault();
    setSavingPhotos(true);
    setError("");
    try {
      const data = await adminApi.updatePhotos(photoDraft.map((p, index) => ({ ...p, position: index })));
      setPhotoDraft(data.photos || []);
      setSiteData({ photos: data.photos || [] });
      showToast({ title: "Gallery saved", message: "Gallery photos have been updated." });
    } catch (requestError) {
      setError(requestError.message);
      showToast({ title: "Could not save gallery", message: requestError.message, tone: "error" });
    } finally {
      setSavingPhotos(false);
    }
  }

  function updateContentValue(section, key, value) {
    setContentDraft((current) => ({ ...current, [section]: { ...(current?.[section] || {}), [key]: value } }));
  }
  function updatePhoto(index, key, value) {
    setPhotoDraft((current) => current.map((photo, itemIndex) => itemIndex === index ? { ...photo, [key]: value } : photo));
  }

  function handlePhotoFile(index, file) {
    if (!file) return;
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = () => {
        const maxW = 1600;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        updatePhoto(index, "url", dataUrl);
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  }
  function addPhoto() {
    if (photoDraft.length >= 20) return;
    setPhotoDraft((current) => [...current, { id: null, label: "", caption: "", url: "", position: current.length }]);
  }
  function removePhoto(index) {
    setPhotoDraft((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  function startEditUser(account) {
    setEditingUserId(account.id);
    setUserDraft({ name: account.name || "", email: account.email || "", role: account.role || "user", password: "" });
  }

  async function saveUser(userId) {
    setSavingUserId(userId);
    try {
      const payload = { ...userDraft };
      if (!payload.password) delete payload.password;
      const data = await adminApi.updateUser(userId, payload);
      setUsers((current) => current.map((item) => (item.id === userId ? data.user : item)));
      setEditingUserId(null);
      setUserDraft({ name: "", email: "", role: "user", password: "" });
      showToast({ title: "User updated", message: "User account details were updated." });
    } catch (requestError) {
      showToast({ title: "Could not update user", message: requestError.message, tone: "error" });
    } finally {
      setSavingUserId(null);
    }
  }

  async function markMessage(messageId, status) {
    try {
      const data = await adminApi.updateMessageStatus(messageId, status);
      setMessages((current) => current.map((m) => (m.id === messageId ? data.data : m)));
      showToast({ title: "Message updated", message: "Support message status updated." });
    } catch (requestError) {
      showToast({ title: "Could not update message", message: requestError.message, tone: "error" });
    }
  }
  async function markDonation(donationId, status) {
    try {
      const data = await adminApi.updateDonationStatus(donationId, status);
      setDonations((current) => current.map((d) => (d.id === donationId ? data.data : d)));
      showToast({ title: "Donation updated", message: "Donation status updated." });
    } catch (requestError) {
      showToast({ title: "Could not update donation", message: requestError.message, tone: "error" });
    }
  }

  function renderOverview() {
    const admins = users.filter((item) => item.role === "admin");
    return (
      <div className="space-y-6">
        <Panel title={`Welcome back, ${user?.name?.split(" ")[0] || "Admin"}.`} description="Manage users, messages, donations, and website content from one place.">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { label: "Registered users", value: users.length, icon: "users" },
              { label: "Administrators", value: admins.length, icon: "shield" },
              { label: "Support messages", value: messages.length, icon: "mail" },
              { label: "Donations", value: donations.length, icon: "heart" },
              { label: "Gallery photos", value: photoDraft.length, icon: "camera" },
              { label: "Content sections", value: Object.keys(contentDraft || {}).length, icon: "book" },
            ].map((card) => (
              <div key={card.label} className="border border-ink/10 bg-cream p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>
                <p className="mt-5 font-display text-3xl font-semibold text-ink">{card.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">{card.label}</p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Quick actions" description="Jump to the most common admin tasks.">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["users", "Manage users"],
              ["messages", "Review messages"],
              ["donations", "Review donations"],
              ["content", "Edit site content"],
              ["photos", "Manage photos"],
            ].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setActiveSection(id)} className="flex items-center justify-between gap-3 border border-ink/10 px-4 py-3 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65 transition hover:border-brand-300 hover:text-brand-700">
                <span>{label}</span>
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            ))}
          </div>
        </Panel>
      </div>
    );
  }

  function renderUsers() {
    return (
      <Panel title="Registered users" description="Edit user name, email, role, or set a new password (leave password blank to keep current).">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-ink/10 text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                <th className="px-3 py-3">Name</th>
                <th className="px-3 py-3">Email</th>
                <th className="px-3 py-3">Role</th>
                <th className="px-3 py-3">Joined</th>
                <th className="px-3 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((account) => {
                const editing = editingUserId === account.id;
                return (
                  <tr key={account.id} className="border-b border-ink/8 align-top text-sm text-ink/70">
                    <td className="px-3 py-3 font-medium text-ink">
                      {editing ? <input value={userDraft.name} onChange={(e) => setUserDraft((c) => ({ ...c, name: e.target.value }))} className="w-full min-w-[160px] border border-ink/15 px-2 py-1.5 text-sm" /> : account.name}
                    </td>
                    <td className="px-3 py-3">
                      {editing ? <input value={userDraft.email} onChange={(e) => setUserDraft((c) => ({ ...c, email: e.target.value }))} className="w-full min-w-[220px] border border-ink/15 px-2 py-1.5 text-sm" /> : account.email}
                    </td>
                    <td className="px-3 py-3">
                      {editing ? (
                        <select value={userDraft.role} onChange={(e) => setUserDraft((c) => ({ ...c, role: e.target.value }))} className="border border-ink/15 px-2 py-1.5 text-sm">
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      ) : (
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${account.role === "admin" ? "bg-brand-100 text-brand-700" : "bg-ink/5 text-ink/55"}`}>{account.role}</span>
                      )}
                    </td>
                    <td className="px-3 py-3">{new Date(account.created_at).toLocaleDateString()}</td>
                    <td className="px-3 py-3">
                      {editing ? (
                        <div className="space-y-2">
                          <input type="password" value={userDraft.password} onChange={(e) => setUserDraft((c) => ({ ...c, password: e.target.value }))} placeholder="New password (optional)" className="w-full min-w-[180px] border border-ink/15 px-2 py-1.5 text-sm" />
                          <div className="flex gap-2">
                            <button type="button" disabled={savingUserId === account.id} onClick={() => saveUser(account.id)} className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-700 disabled:opacity-50">{savingUserId === account.id ? "Saving..." : "Save"}</button>
                            <button type="button" onClick={() => setEditingUserId(null)} className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <button type="button" onClick={() => startEditUser(account)} className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-700">Edit</button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {users.length === 0 && <tr><td className="px-3 py-6 text-sm text-ink/45" colSpan={5}>No users found.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>
    );
  }

  function renderMessages() {
    return (
      <Panel title="Support messages" description="Messages sent from the contact form. Mark as read when handled.">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-ink/10 text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                <th className="px-3 py-3">From</th>
                <th className="px-3 py-3">Subject</th>
                <th className="px-3 py-3">Message</th>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m.id} className="border-b border-ink/8 align-top text-sm text-ink/70">
                  <td className="px-3 py-3"><p className="font-semibold text-ink">{m.name}</p><p className="text-[11px] text-ink/45">{m.email}</p></td>
                  <td className="px-3 py-3">{m.subject}</td>
                  <td className="px-3 py-3 max-w-md"><p className="whitespace-pre-wrap text-xs leading-5">{m.message}</p></td>
                  <td className="px-3 py-3 text-xs">{new Date(m.created_at).toLocaleString()}</td>
                  <td className="px-3 py-3">
                    <button type="button" onClick={() => markMessage(m.id, m.status === "new" ? "read" : "new")} className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${m.status === "read" ? "bg-ink/10 text-ink/60" : "bg-brand-100 text-brand-700"}`}>{m.status}</button>
                  </td>
                </tr>
              ))}
              {messages.length === 0 && <tr><td className="px-3 py-6 text-sm text-ink/45" colSpan={5}>No messages yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>
    );
  }

  function renderDonations() {
    return (
      <Panel title="Donation records" description="Donations submitted by users. Confirm when payment is verified.">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-ink/10 text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">
                <th className="px-3 py-3">Donor</th>
                <th className="px-3 py-3">Amount</th>
                <th className="px-3 py-3">Method</th>
                <th className="px-3 py-3">Reference</th>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d.id} className="border-b border-ink/8 align-top text-sm text-ink/70">
                  <td className="px-3 py-3"><p className="font-semibold text-ink">{d.donor_name}</p><p className="text-[11px] text-ink/45">{d.donor_email}</p>{d.message ? <p className="mt-1 text-[11px] text-ink/50">{d.message}</p> : null}</td>
                  <td className="px-3 py-3">{d.amount ? `${d.currency} ${Number(d.amount).toFixed(2)}` : "?"}</td>
                  <td className="px-3 py-3">{d.method}</td>
                  <td className="px-3 py-3 text-xs">{d.reference || "?"}</td>
                  <td className="px-3 py-3 text-xs">{new Date(d.created_at).toLocaleString()}</td>
                  <td className="px-3 py-3">
                    <button type="button" onClick={() => markDonation(d.id, d.status === "pending" ? "confirmed" : "pending")} className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${d.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>{d.status}</button>
                  </td>
                </tr>
              ))}
              {donations.length === 0 && <tr><td className="px-3 py-6 text-sm text-ink/45" colSpan={6}>No donations recorded yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>
    );
  }

  function renderContent() {
    const draft = contentDraft || content;
    return (
      <form onSubmit={saveContent} className="space-y-6">
        <Panel title="Home page text" description="Edit the main hero text shown on the homepage.">
          <div className="grid gap-4">
            <Field label="Eyebrow" value={draft.home?.eyebrow} onChange={(v) => updateContentValue("home", "eyebrow", v)} />
            <Field label="Title" value={draft.home?.title} onChange={(v) => updateContentValue("home", "title", v)} />
            <Field label="Subtitle" value={draft.home?.subtitle} onChange={(v) => updateContentValue("home", "subtitle", v)} />
            <Field label="Description" value={draft.home?.description} onChange={(v) => updateContentValue("home", "description", v)} multiline />
          </div>
        </Panel>
        <Panel title="About page text" description="Edit the public about page content.">
          <div className="grid gap-4">
            <Field label="Eyebrow" value={draft.about?.eyebrow} onChange={(v) => updateContentValue("about", "eyebrow", v)} />
            <Field label="Title" value={draft.about?.title} onChange={(v) => updateContentValue("about", "title", v)} />
            <Field label="Description" value={draft.about?.description} onChange={(v) => updateContentValue("about", "description", v)} multiline />
            <Field label="Intro" value={draft.about?.intro} onChange={(v) => updateContentValue("about", "intro", v)} multiline />
          </div>
        </Panel>
        <Panel title="Mission and vision" description="Edit the organization mission and vision.">
          <div className="grid gap-4">
            <Field label="Mission" value={draft.organization?.mission} onChange={(v) => updateContentValue("organization", "mission", v)} multiline />
            <Field label="Vision" value={draft.organization?.vision} onChange={(v) => updateContentValue("organization", "vision", v)} multiline />
          </div>
        </Panel>
        <Panel title="Gallery section text" description="Edit the heading shown above the gallery.">
          <div className="grid gap-4">
            <Field label="Eyebrow" value={draft.gallery?.eyebrow} onChange={(v) => updateContentValue("gallery", "eyebrow", v)} />
            <Field label="Title" value={draft.gallery?.title} onChange={(v) => updateContentValue("gallery", "title", v)} />
            <Field label="Description" value={draft.gallery?.description} onChange={(v) => updateContentValue("gallery", "description", v)} multiline />
          </div>
        </Panel>
        <div className="flex justify-end">
          <Button type="submit" disabled={savingContent}>{savingContent ? "Saving..." : "Save Content"}</Button>
        </div>
      </form>
    );
  }

  function renderPhotos() {
    return (
      <form onSubmit={savePhotos} className="space-y-6">
        <Panel title="Gallery photos" description="Add, remove, or update photo. You can paste an image URL/path or upload an image file (it will be saved as a data image). Preview shows exactly what will appear on the website.">
          <div className="space-y-4">
            {photoDraft.map((photo, index) => (
              <div key={photo.id || `new-${index}`} className="border border-ink/10 bg-cream p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">Photo {index + 1}</p>
                  <button type="button" onClick={() => removePhoto(index)} className="text-[10px] font-bold uppercase tracking-[0.14em] text-red-600 hover:text-red-700">Remove</button>
                </div>
                <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Label" value={photo.label} onChange={(v) => updatePhoto(index, "label", v)} />
                    <label className="block">
                      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">Choose from site photos</span>
                      <select
                        value={SITE_PHOTO_LIBRARY.find((p) => p.url === photo.url)?.url || ""}
                        onChange={(e) => {
                          const picked = SITE_PHOTO_LIBRARY.find((p) => p.url === e.target.value);
                          if (!picked) return;
                          updatePhoto(index, "url", picked.url);
                          if (!photo.label) updatePhoto(index, "label", picked.label);
                          if (!photo.caption) updatePhoto(index, "caption", picked.caption);
                        }}
                        className="block w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-500"
                      >
                        <option value="">Select existing site photo...</option>
                        {SITE_PHOTO_LIBRARY.map((p) => (
                          <option key={p.url} value={p.url}>{p.label}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">Image URL / path</span>
                      <input value={photo.url || ""} onChange={(e) => updatePhoto(index, "url", e.target.value)} placeholder="/images/site/... or https://..." className="block w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10" />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">Upload image file (optional)</span>
                      <input type="file" accept="image/*" onChange={(e) => handlePhotoFile(index, e.target.files?.[0])} className="block w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink" />
                      <p className="mt-2 text-[11px] text-ink/45">Ifoto nini ihita igabanurwa mbere yo kubikwa (birinda "request entity too large").</p>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">Caption</span>
                      <textarea value={photo.caption || ""} onChange={(e) => updatePhoto(index, "caption", e.target.value)} rows={3} className="block w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10" />
                    </label>
                  </div>
                  <div className="border border-ink/10 bg-white p-3">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">Preview</p>
                    {photo.url ? (
                      <img src={photo.url} alt={photo.label || "Preview"} className="aspect-[4/3] w-full object-cover bg-ink/5" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center bg-ink/5 text-xs text-ink/40">No image</div>
                    )}
                    <p className="mt-2 text-xs font-medium text-ink/70 line-clamp-2">{photo.label || "Untitled photo"}</p>
                  </div>
                </div>
              </div>
            ))}
            {photoDraft.length === 0 && <p className="text-sm text-ink/50">No photos yet. Add one.</p>}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button type="button" variant="outline" onClick={addPhoto}>Add Photo</Button>
          </div>
        </Panel>
        <div className="flex justify-end">
          <Button type="submit" disabled={savingPhotos}>{savingPhotos ? "Saving..." : "Save Gallery"}</Button>
        </div>
      </form>
    );
  }

  const active = sections.find((s) => s.id === activeSection) || sections[0];
  const body = { overview: renderOverview, users: renderUsers, messages: renderMessages, donations: renderDonations, content: renderContent, photos: renderPhotos }[activeSection]();

  return (
    <div className="min-h-screen bg-[#f4f1ec] text-ink lg:h-screen lg:overflow-hidden">
      <div className="flex min-h-screen flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
        <aside className="w-full shrink-0 bg-ink text-white lg:flex lg:h-screen lg:w-[280px] lg:flex-col lg:overflow-y-auto">
          <div className="border-b border-white/10 px-5 py-5 sm:px-6">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-brand-300">HWR-RW</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Admin Control</h2>
            <p className="mt-2 text-xs leading-5 text-white/50">Manage users, content, messages, donations and gallery.</p>
          </div>
          <nav className="grid grid-cols-2 gap-1 px-3 py-4 sm:grid-cols-3 lg:block lg:flex-1 lg:space-y-1 lg:overflow-y-auto lg:px-3 lg:py-5">
            {sections.map((section) => (
              <button key={section.id} type="button" onClick={() => setActiveSection(section.id)} className={`flex w-full items-center gap-3 rounded-sm px-3 py-3 text-left text-[10px] font-bold uppercase tracking-[0.12em] transition sm:px-4 sm:text-[11px] ${activeSection === section.id ? "bg-brand-500 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                <Icon name={section.icon} className="h-4 w-4 shrink-0" />
                <span className="min-w-0 truncate">{section.label}</span>
              </button>
            ))}
          </nav>
          <div className="space-y-3 border-t border-white/10 px-5 py-5">
            <div className="px-1">
              <p className="text-sm font-semibold text-white">{user?.name || "Administrator"}</p>
              <p className="mt-1 break-all text-[11px] text-white/45">{user?.email}</p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link to="/" className="flex items-center gap-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/55 hover:text-white"><Icon name="arrowLeft" className="h-3.5 w-3.5" />View website</Link>
              <button type="button" onClick={logout} className="flex items-center gap-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-red-300 hover:text-red-200"><Icon name="logOut" className="h-3.5 w-3.5" />Logout</button>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col lg:h-screen lg:overflow-hidden">
          <header className="sticky top-0 z-20 border-b border-ink/10 bg-white/95 backdrop-blur">
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-600">Admin Control Panel</p>
                <h1 className="mt-1 truncate font-display text-2xl font-semibold text-ink sm:text-3xl">{active.label}</h1>
              </div>
              <div className="hidden items-center gap-3 sm:flex">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700">Administrator</span>
                <Link to="/" className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50 hover:text-brand-700">View site</Link>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:overflow-y-auto lg:px-8 lg:py-8">
            <div className="mx-auto max-w-7xl">
              {error && <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
              {loading ? (
                <div className="border border-ink/10 bg-white p-10 text-center text-sm text-ink/50 shadow-card">Loading admin data...</div>
              ) : body}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
