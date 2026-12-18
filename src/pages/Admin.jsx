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
