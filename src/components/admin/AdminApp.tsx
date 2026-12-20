"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import {
  ArrowDown, ArrowUp, Eye, EyeOff, Inbox, LayoutGrid, LogOut, Mail,
  Pencil, Plus, Settings as SettingsIcon, Star, Trash2, Upload, X,
} from "lucide-react";
import { ADMIN_EMAIL, getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { COLLECTIONS, SETTINGS_FIELDS, type Collection, type Field } from "./collections";

type Row = Record<string, unknown> & { id?: string | number };
type Note = { kind: "ok" | "err" | "info"; text: string } | null;

export default function AdminApp() {
  const supabase = getBrowserSupabase();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [view, setView] = useState<string>("projects");

  useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  if (!isSupabaseConfigured || !supabase) return <SetupState />;
  if (checking) {
    return (
      <div className="login-wrap"><p style={{ color: "var(--muted)" }}>Checking login…</p></div>
    );
  }
  if (!user) return <Login supabase={supabase} />;

  const collection = COLLECTIONS.find((c) => c.key === view);

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <a href="/" className="logo" style={{ fontSize: "1.3rem" }}>
          <span className="mark">T</span>Tamim<em>Hossain</em>
        </a>
        <p className="sub">Admin panel · {user.email}</p>
        <nav className="admin-nav" aria-label="Admin">
          <button className={view === "settings" ? "active" : ""} onClick={() => setView("settings")}>
            <SettingsIcon /> Site Settings
          </button>
          {COLLECTIONS.map((c) => (
            <button key={c.key} className={view === c.key ? "active" : ""} onClick={() => setView(c.key)}>
              <LayoutGrid /> {c.label}
            </button>
          ))}
          <button className={view === "inbox" ? "active" : ""} onClick={() => setView("inbox")}>
            <Inbox /> Contact Inbox
          </button>
          <button onClick={() => supabase.auth.signOut()}>
            <LogOut /> Log out
          </button>
        </nav>
      </aside>
      <main className="admin-main">
        {user.email !== ADMIN_EMAIL && (
          <div className="admin-note err">
            You are logged in as {user.email}, but only {ADMIN_EMAIL} can save changes.
            The database will reject edits from this account.
          </div>
        )}
        {view === "settings" && <SettingsEditor supabase={supabase} />}
        {view === "inbox" && <InboxView supabase={supabase} />}
        {collection && <CollectionEditor key={collection.key} supabase={supabase} collection={collection} />}
      </main>
    </div>
  );
}

/* ---------------- setup state (no Supabase yet) ---------------- */
function SetupState() {
  return (
    <div className="login-wrap">
      <div className="login-card" style={{ width: "min(640px, 100%)" }}>
        <span className="eyebrow">Admin Panel</span>
        <h1>Backend not connected yet</h1>
        <p>
          The website is running on built-in seed content. To enable login, editing
          and the contact inbox, connect Supabase once:
        </p>
        <ol className="setup-steps">
          <li>Create a free project at <b>supabase.com</b>.</li>
          <li>Open <b>SQL Editor</b>, paste everything from <code>supabase/schema.sql</code> and run it.</li>
          <li>In <b>Authentication → Users</b>, create the admin user <code>{ADMIN_EMAIL}</code> with a strong password.</li>
          <li>Copy <code>.env.example</code> to <code>.env.local</code> and fill in your Supabase URL + anon key.</li>
          <li>Restart the site (<code>npm run dev</code>) and come back to <code>/admin</code>.</li>
        </ol>
        <p style={{ fontSize: "0.9rem" }}>
          Full step-by-step instructions are in the project <b>README.md</b>.
          Nothing here pretends to save — editing unlocks after setup.
        </p>
        <a href="/" className="btn btn-primary" style={{ marginTop: "1.2rem" }}>← Back to website</a>
      </div>
    </div>
  );
}

/* ---------------- login ---------------- */
function Login({ supabase }: { supabase: SupabaseClient }) {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [note, setNote] = useState<Note>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setNote(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setNote({ kind: "err", text: error.message });
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <span className="eyebrow">Welcome back</span>
        <h1>Admin Login</h1>
        <p style={{ marginBottom: "1.6rem" }}>Manage every section of the portfolio — no code needed.</p>
        {note && <div className={`admin-note ${note.kind}`}>{note.text}</div>}
        <div style={{ display: "grid", gap: "1.1rem" }}>
          <div className="field">
            <label htmlFor="adm-email">Email</label>
            <input id="adm-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="adm-pass">Password</label>
            <input id="adm-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy} style={{ justifyContent: "center" }}>
            {busy ? "Logging in…" : "Log in"}
          </button>
          <a href="/" style={{ textAlign: "center", color: "var(--muted)", fontWeight: 600, fontSize: "0.9rem" }}>
            ← Back to website
          </a>
        </div>
      </form>
    </div>
  );
}

/* ---------------- file upload field ---------------- */
function FileField({
  supabase, table, field, value, onChange,
}: {
  supabase: SupabaseClient; table: string; field: Field;
  value: string; onChange: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isImage = field.accept?.includes("image");

  const upload = async (file: File) => {
    setBusy(true); setError("");
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `${table}/${Date.now()}-${safe}`;
    const { error: upErr } = await supabase.storage.from("media").upload(path, file, { upsert: true });
    if (upErr) {
      setError(upErr.message);
      setBusy(false);
      return;
    }
    const { data } = supabase.storage.from("media").getPublicUrl(path);
    onChange(data.publicUrl);
    setBusy(false);
  };

  return (
    <div className="field">
      <label>{field.label}</label>
      <div className="upload-box">
        {value && isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="Current upload preview" />
        ) : (
          <div style={{ width: 92, height: 70, borderRadius: 12, background: "var(--bg)", display: "grid", placeItems: "center", color: "var(--muted-2)", fontSize: "0.78rem", flex: "none" }}>
            {value ? "File set" : "No file"}
          </div>
        )}
        <div>
          <label className="file-label">
            <Upload size={16} /> {busy ? "Uploading…" : "Choose File"}
            <input
              type="file" accept={field.accept} disabled={busy}
              onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
            />
          </label>
          {field.hint && <p className="hint" style={{ marginTop: "0.5rem" }}>{field.hint}</p>}
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              style={{ background: "none", border: "none", color: "#FF8A7A", fontWeight: 700, fontSize: "0.85rem", marginTop: "0.4rem", padding: 0 }}
            >
              Remove file
            </button>
          )}
          {error && <p className="hint" style={{ color: "#fca5a5", marginTop: "0.4rem" }}>{error}</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------------- generic field renderer ---------------- */
function FieldInput({
  supabase, table, field, value, onChange,
}: {
  supabase: SupabaseClient; table: string; field: Field;
  value: unknown; onChange: (v: unknown) => void;
}) {
  if (field.type === "file") {
    return (
      <FileField supabase={supabase} table={table} field={field}
        value={String(value || "")} onChange={(url) => onChange(url)} />
    );
  }
  if (field.type === "checkbox") {
    return (
      <label className="check-line" style={{ alignSelf: "end", paddingBottom: "0.7rem" }}>
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        {field.label}
      </label>
    );
  }
  return (
    <div className="field">
      <label>{field.label}</label>
      {field.type === "textarea" ? (
        <textarea value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === "select" ? (
        <select value={String(value ?? field.options?.[0] ?? "")} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={field.type === "number" ? "number" : field.type === "color" ? "color" : "text"}
          value={String(value ?? "")}
          onChange={(e) => onChange(field.type === "number" ? Number(e.target.value) : e.target.value)}
          style={field.type === "color" ? { height: 52, padding: 6 } : undefined}
        />
      )}
      {field.hint && <p style={{ fontSize: "0.82rem", color: "var(--muted-2)", marginTop: "0.35rem" }}>{field.hint}</p>}
    </div>
  );
}

/* ---------------- collection CRUD ---------------- */
function CollectionEditor({ supabase, collection }: { supabase: SupabaseClient; collection: Collection }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | null>(null);
  const [note, setNote] = useState<Note>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(collection.table).select("*").order("sort_order");
    if (error) setNote({ kind: "err", text: error.message });
    setRows((data as Row[]) || []);
    setLoading(false);
  }, [supabase, collection.table]);

  useEffect(() => { load(); }, [load]);

  const blank = (): Row => {
    const row: Row = { published: true, sort_order: rows.length + 1 };
    collection.fields.forEach((f) => {
      row[f.name] = f.type === "checkbox" ? false : f.type === "number" ? 0 : f.type === "select" ? f.options?.[0] : f.type === "color" ? "#7C5CFF" : "";
    });
    return row;
  };

  const save = async () => {
    if (!editing) return;
    const payload: Row = { ...editing };
    const id = payload.id;
    delete payload.id; delete payload.created_at;
    const res = id
      ? await supabase.from(collection.table).update(payload).eq("id", id)
      : await supabase.from(collection.table).insert(payload);
    if (res.error) { setNote({ kind: "err", text: res.error.message }); return; }
    setNote({ kind: "ok", text: "Saved. The website now shows the updated content." });
    setEditing(null);
    load();
  };

  const remove = async (row: Row) => {
    if (!confirm(`Delete "${String(row[collection.titleField] || "this item")}"? This cannot be undone.`)) return;
    const { error } = await supabase.from(collection.table).delete().eq("id", row.id);
    if (error) { setNote({ kind: "err", text: error.message }); return; }
    setNote({ kind: "ok", text: "Deleted." });
    load();
  };

  const toggle = async (row: Row, key: string) => {
    const { error } = await supabase.from(collection.table)
      .update({ [key]: !row[key] }).eq("id", row.id);
    if (error) { setNote({ kind: "err", text: error.message }); return; }
    load();
  };

  const move = async (index: number, dir: -1 | 1) => {
    const other = rows[index + dir];
    if (!other) return;
    const a = rows[index];
    await supabase.from(collection.table).update({ sort_order: other.sort_order }).eq("id", a.id);
    await supabase.from(collection.table).update({ sort_order: a.sort_order }).eq("id", other.id);
    load();
  };

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>{collection.label}</h1>
          <p>{rows.length} item(s). Use the arrows to reorder, the eye to publish or hide.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditing(blank())}>
          <Plus /> Add New
        </button>
      </div>
      {note && <div className={`admin-note ${note.kind}`}>{note.text}</div>}

      {editing && (
        <div className="admin-card" style={{ marginBottom: "1.4rem" }}>
          <div className="admin-head" style={{ marginBottom: "1.2rem" }}>
            <h2 style={{ fontSize: "1.3rem" }}>{editing.id ? "Edit" : "Add"} — {collection.label}</h2>
            <button className="icon-btn" aria-label="Close editor" onClick={() => setEditing(null)}><X /></button>
          </div>
          <div className="admin-form">
            {collection.fields.map((f) => (
              <div key={f.name} className={f.full ? "full" : ""}>
                <FieldInput
                  supabase={supabase} table={collection.table} field={f}
                  value={editing[f.name]}
                  onChange={(v) => setEditing({ ...editing, [f.name]: v })}
                />
              </div>
            ))}
            <label className="check-line">
              <input
                type="checkbox" checked={Boolean(editing.published)}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              Published (visible on website)
            </label>
          </div>
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.4rem" }}>
            <button className="btn btn-primary" onClick={save}>Save</button>
            <button className="btn btn-dark" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}

      {loading ? <p style={{ color: "var(--muted)" }}>Loading…</p> : (
        <div className="admin-rows">
          {rows.map((row, i) => (
            <div className="admin-row" key={String(row.id)}>
              {collection.thumbField && row[collection.thumbField] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="thumb" src={String(row[collection.thumbField])} alt="" />
              ) : null}
              <div className="grow">
                <b>{String(row[collection.titleField] || "Untitled")}</b>
                {collection.subtitleField && <span>{String(row[collection.subtitleField] || "")}</span>}
              </div>
              {Boolean(row.featured) && <span className="pill star"><Star size={11} /> Featured</span>}
              <span className={`pill ${row.published ? "on" : "off"}`}>{row.published ? "Published" : "Draft"}</span>
              <button className="icon-btn" aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0}><ArrowUp /></button>
              <button className="icon-btn" aria-label="Move down" onClick={() => move(i, 1)} disabled={i === rows.length - 1}><ArrowDown /></button>
              <button className="icon-btn" aria-label="Toggle published" onClick={() => toggle(row, "published")}>
                {row.published ? <Eye /> : <EyeOff />}
              </button>
              <button className="icon-btn" aria-label="Edit" onClick={() => setEditing({ ...row })}><Pencil /></button>
              <button className="icon-btn danger" aria-label="Delete" onClick={() => remove(row)}><Trash2 /></button>
            </div>
          ))}
          {rows.length === 0 && (
            <div className="admin-card"><p>No items yet. Click “Add New” to create the first one.</p></div>
          )}
        </div>
      )}
    </>
  );
}

/* ---------------- settings singleton ---------------- */
function SettingsEditor({ supabase }: { supabase: SupabaseClient }) {
  const [row, setRow] = useState<Row | null>(null);
  const [note, setNote] = useState<Note>(null);

  useEffect(() => {
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle()
      .then(({ data, error }) => {
        if (error) setNote({ kind: "err", text: error.message });
        setRow((data as Row) || { id: 1 });
      });
  }, [supabase]);

  const save = async () => {
    if (!row) return;
    const payload: Row = { ...row, id: 1 };
    delete payload.created_at; delete payload.updated_at;
    const { error } = await supabase.from("site_settings").upsert(payload);
    setNote(error ? { kind: "err", text: error.message } : { kind: "ok", text: "Settings saved. The website is updated." });
  };

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Site Settings</h1>
          <p>Name, hero, about, contact details, portrait, CV, showreel and SEO.</p>
        </div>
        <button className="btn btn-primary" onClick={save} disabled={!row}>Save Settings</button>
      </div>
      {note && <div className={`admin-note ${note.kind}`}>{note.text}</div>}
      {!row ? <p style={{ color: "var(--muted)" }}>Loading…</p> : (
        <div className="admin-card">
          <div className="admin-form">
            {SETTINGS_FIELDS.map((f) => (
              <div key={f.name} className={f.full ? "full" : ""}>
                <FieldInput
                  supabase={supabase} table="settings" field={f}
                  value={row[f.name]}
                  onChange={(v) => setRow({ ...row, [f.name]: v })}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- contact inbox ---------------- */
function InboxView({ supabase }: { supabase: SupabaseClient }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [note, setNote] = useState<Note>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) setNote({ kind: "err", text: error.message });
    setRows((data as Row[]) || []);
  }, [supabase]);

  useEffect(() => { load(); }, [load]);

  const markRead = async (row: Row) => {
    await supabase.from("contact_messages").update({ is_read: !row.is_read }).eq("id", row.id);
    load();
  };
  const remove = async (row: Row) => {
    if (!confirm("Delete this message?")) return;
    await supabase.from("contact_messages").delete().eq("id", row.id);
    load();
  };

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Contact Inbox</h1>
          <p>Messages sent from the website contact form.</p>
        </div>
      </div>
      {note && <div className={`admin-note ${note.kind}`}>{note.text}</div>}
      <div className="admin-rows">
        {rows.map((row) => (
          <div className="admin-card" key={String(row.id)} style={{ opacity: row.is_read ? 0.72 : 1 }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 220 }}>
                <b>{String(row.name)}</b>{" "}
                <span style={{ color: "var(--muted-2)", fontSize: "0.86rem" }}>
                  {String(row.email)} · {row.created_at ? new Date(String(row.created_at)).toLocaleString() : ""}
                </span>
                {Boolean(row.subject) && <div style={{ fontWeight: 700, marginTop: "0.3rem" }}>{String(row.subject)}</div>}
                <p className="msg-body">{String(row.message)}</p>
              </div>
              <span className={`pill ${row.is_read ? "off" : "on"}`}>{row.is_read ? "Read" : "New"}</span>
              <a className="icon-btn" href={`mailto:${String(row.email)}`} aria-label="Reply by email"><Mail /></a>
              <button className="icon-btn" aria-label="Toggle read" onClick={() => markRead(row)}>
                {row.is_read ? <EyeOff /> : <Eye />}
              </button>
              <button className="icon-btn danger" aria-label="Delete message" onClick={() => remove(row)}><Trash2 /></button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <div className="admin-card"><p>No messages yet.</p></div>}
      </div>
    </>
  );
}
