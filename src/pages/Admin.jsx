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
