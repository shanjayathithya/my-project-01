"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  Download,
  FileImage,
  FileText,
  Filter,
  KeyRound,
  LoaderCircle,
  Mail,
  Phone,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { RequestPayload, UploadedFile } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type StoredRequest = RequestPayload & {
  id: string;
  status: "pending" | "in progress" | "completed";
  createdAt: string;
};

const storageKey = "blueframe-admin-key";

export function AdminDashboard() {
  const [adminKey, setAdminKey] = useState("");
  const [savedKey, setSavedKey] = useState("");
  const [requests, setRequests] = useState<StoredRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const existing = window.sessionStorage.getItem(storageKey) ?? "";
    setSavedKey(existing);
    setAdminKey(existing);
  }, []);

  useEffect(() => {
    if (savedKey) {
      void fetchRequests(savedKey);
    }
  }, [savedKey]);

  const services = useMemo(
    () => ["All", ...new Set(requests.map((request) => request.serviceType))],
    [requests],
  );

  const filteredRequests = useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    const result = requests.filter((request) => {
      const matchesQuery =
        request.name.toLowerCase().includes(normalizedQuery) ||
        request.email.toLowerCase().includes(normalizedQuery) ||
        request.serviceType.toLowerCase().includes(normalizedQuery);
      const matchesService = serviceFilter === "All" || request.serviceType === serviceFilter;
      return matchesQuery && matchesService;
    });

    return result.sort((a, b) =>
      sortBy === "latest"
        ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [query, requests, serviceFilter, sortBy]);

  const selectedRequest =
    filteredRequests.find((request) => request.id === selectedId) ?? filteredRequests[0] ?? null;

  async function fetchRequests(key: string) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/requests", {
        headers: {
          "x-admin-key": key,
        },
      });

      const result = (await response.json()) as { requests?: StoredRequest[]; error?: string };

      if (!response.ok || !result.requests) {
        throw new Error(result.error ?? "Unable to load requests.");
      }

      setRequests(result.requests);
      if (!selectedId && result.requests[0]) {
        setSelectedId(result.requests[0].id);
      }
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "Unable to load requests.");
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }

  function unlockDashboard() {
    window.sessionStorage.setItem(storageKey, adminKey);
    setSavedKey(adminKey);
  }

  async function handleStatusChange(status: StoredRequest["status"]) {
    if (!selectedRequest || !savedKey) return;

    setUpdatingStatus(true);
    setError(null);

    try {
      const response = await fetch(`/api/requests/${selectedRequest.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": savedKey,
        },
        body: JSON.stringify({ status }),
      });

      const result = (await response.json()) as { request?: StoredRequest; error?: string };

      if (!response.ok || !result.request) {
        throw new Error(result.error ?? "Unable to update status.");
      }

      setRequests((current) =>
        current.map((request) => (request.id === result.request?.id ? result.request : request)),
      );
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  }

  return (
    <section className="px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-[28px] border border-slate-200/80 bg-white/75 px-6 py-4 text-sm text-slate-600 shadow-card">
          This is your separate backoffice software. Customers are not shown this area in the public site navigation.
        </div>
        <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
          <aside className="glass-panel rounded-[32px] p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-blueframe/15 p-3 text-blueframe">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-blueframe">Backoffice</p>
                <h1 className="font-display text-2xl text-slate-950">Request Manager</h1>
              </div>
            </div>

            <div className="mt-8 rounded-[26px] border border-slate-200/80 bg-white/70 p-4">
              <label className="block">
                <span className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <KeyRound className="h-4 w-4 text-blueframe" />
                  Admin API Key
                </span>
                <input
                  value={adminKey}
                  onChange={(event) => setAdminKey(event.target.value)}
                  type="password"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blueframe/60"
                  placeholder="Enter admin key"
                />
              </label>
              <button
                type="button"
                onClick={unlockDashboard}
                className="mt-4 w-full rounded-full bg-blueframe px-4 py-3 text-sm font-medium text-white transition hover:shadow-glow"
              >
                Unlock backoffice
              </button>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Use the key from `.env.local` to access requests and status controls.
              </p>
            </div>

            <div className="mt-6 grid gap-4">
              <MetricCard label="Total requests" value={String(requests.length)} />
              <MetricCard
                label="Pending"
                value={String(requests.filter((request) => request.status === "pending").length)}
              />
              <MetricCard
                label="Completed"
                value={String(requests.filter((request) => request.status === "completed").length)}
              />
            </div>
          </aside>

          <div className="space-y-6">
            <div className="glass-panel rounded-[32px] p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-blueframe">Operations</p>
                  <h2 className="mt-2 font-display text-3xl text-slate-950">Customer request inbox</h2>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <label className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search name, email, service"
                      className="w-full rounded-full border border-slate-200 bg-white px-11 py-3 text-sm text-slate-900 outline-none focus:border-blueframe/60"
                    />
                  </label>
                  <label className="relative">
                    <Filter className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      value={serviceFilter}
                      onChange={(event) => setServiceFilter(event.target.value)}
                      className="w-full appearance-none rounded-full border border-slate-200 bg-white px-11 py-3 text-sm text-slate-900 outline-none focus:border-blueframe/60"
                    >
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </label>
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value as "latest" | "oldest")}
                    className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blueframe/60"
                  >
                    <option value="latest">Latest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="mt-10 flex items-center justify-center gap-3 rounded-[28px] border border-slate-200/80 bg-white/70 px-6 py-14 text-slate-600">
                  <LoaderCircle className="h-5 w-5 animate-spin text-blueframe" />
                  Loading requests
                </div>
              ) : error ? (
                <div className="mt-10 rounded-[28px] border border-rose-200 bg-rose-50 px-6 py-8 text-rose-700">
                  {error}
                </div>
              ) : (
                <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/70">
                  <div className="grid grid-cols-[1.1fr_1fr_1fr_130px_130px] gap-4 border-b border-slate-200/80 px-6 py-4 text-xs uppercase tracking-[0.18em] text-slate-500">
                    <span>Name</span>
                    <span>Service</span>
                    <span>Email / Phone</span>
                    <span>Status</span>
                    <span>Date</span>
                  </div>
                  {filteredRequests.length === 0 ? (
                    <div className="px-6 py-12 text-center text-slate-500">No requests match the current filters.</div>
                  ) : (
                    filteredRequests.map((request) => (
                      <button
                        key={request.id}
                        type="button"
                        onClick={() => setSelectedId(request.id)}
                        className={`grid w-full grid-cols-[1.1fr_1fr_1fr_130px_130px] gap-4 border-b border-slate-200/60 px-6 py-5 text-left transition last:border-b-0 ${
                          selectedRequest?.id === request.id ? "bg-blueframe/8" : "hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-medium text-slate-900">{request.name}</span>
                        <span className="text-slate-600">{request.serviceType}</span>
                        <span className="text-slate-600">
                          {request.email}
                          <br />
                          {request.phone}
                        </span>
                        <span>
                          <StatusBadge status={request.status} />
                        </span>
                        <span className="text-slate-500">{formatDate(request.createdAt)}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {selectedRequest && (
              <div className="glass-panel rounded-[32px] p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-blueframe">Detailed view</p>
                    <h3 className="mt-2 font-display text-3xl text-slate-950">{selectedRequest.name}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={selectedRequest.status} />
                    <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
                      Submitted {formatDate(selectedRequest.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <StatusButton
                    label="Pending"
                    active={selectedRequest.status === "pending"}
                    icon={<Clock3 className="h-4 w-4" />}
                    disabled={updatingStatus}
                    onClick={() => handleStatusChange("pending")}
                  />
                  <StatusButton
                    label="In Progress"
                    active={selectedRequest.status === "in progress"}
                    icon={<LoaderCircle className={`h-4 w-4 ${updatingStatus ? "animate-spin" : ""}`} />}
                    disabled={updatingStatus}
                    onClick={() => handleStatusChange("in progress")}
                  />
                  <StatusButton
                    label="Completed"
                    active={selectedRequest.status === "completed"}
                    icon={<CheckCircle2 className="h-4 w-4" />}
                    disabled={updatingStatus}
                    onClick={() => handleStatusChange("completed")}
                  />
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <DetailCard label="Email" value={selectedRequest.email} icon={<Mail className="h-4 w-4" />} />
                  <DetailCard label="Phone" value={selectedRequest.phone} icon={<Phone className="h-4 w-4" />} />
                  <DetailCard label="Service" value={selectedRequest.serviceType} />
                  <DetailCard label="Budget" value={formatCurrency(selectedRequest.budget)} />
                  <DetailCard label="Deadline" value={selectedRequest.deadline} />
                  <DetailCard label="Status" value={selectedRequest.status} />
                  <DetailCard label="References" value={selectedRequest.referenceLinks.join(", ") || "None"} />
                  <DetailCard label="Extras" value={selectedRequest.options.join(", ") || "None"} />
                </div>

                <div className="mt-6 rounded-[28px] border border-slate-200/80 bg-white/70 p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Project description</p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
                    {selectedRequest.description}
                  </p>
                </div>

                <div className="mt-6 rounded-[28px] border border-slate-200/80 bg-white/70 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Uploaded files</p>
                    <p className="text-sm text-slate-500">{selectedRequest.files.length} file(s)</p>
                  </div>
                  {selectedRequest.files.length === 0 ? (
                    <p className="mt-4 text-sm text-slate-500">No files were uploaded for this request.</p>
                  ) : (
                    <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {selectedRequest.files.map((file, index) => (
                        <FileCard key={`${file.url}-${index}`} file={file} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-slate-200/80 bg-white/70 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-3 font-display text-3xl text-slate-950">{value}</p>
    </div>
  );
}

function DetailCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200/80 bg-white/70 p-4">
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
        {icon}
        {label}
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: StoredRequest["status"] }) {
  const classes =
    status === "completed"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : status === "in progress"
        ? "border-amber-200 bg-amber-50 text-amber-700"
        : "border-slate-200 bg-slate-100 text-slate-700";

  return <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.18em] ${classes}`}>{status}</span>;
}

function StatusButton({
  label,
  active,
  icon,
  disabled,
  onClick,
}: {
  label: string;
  active: boolean;
  icon: React.ReactNode;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
        active
          ? "bg-blueframe text-white"
          : "border border-slate-200 bg-white text-slate-700 hover:border-blueframe/40"
      } disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {icon}
      {label}
    </button>
  );
}

function FileCard({ file }: { file: UploadedFile }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-slate-50">
      <div className="relative flex h-44 items-center justify-center bg-white">
        {file.isImage ? (
          <Image src={file.url} alt={file.name} fill className="object-cover" sizes="300px" />
        ) : (
          <div className="flex flex-col items-center gap-3 text-slate-500">
            {file.type === "application/pdf" ? <FileText className="h-10 w-10" /> : <FileImage className="h-10 w-10" />}
            <span className="text-xs uppercase tracking-[0.18em]">{file.type || "File"}</span>
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <p className="truncate text-sm font-medium text-slate-900">{file.name}</p>
        <p className="text-xs text-slate-500">
          {file.type} • {formatFileSize(file.size)}
        </p>
        <a
          href={file.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-blueframe/40 hover:text-slate-950"
        >
          <Download className="h-4 w-4" />
          Open / Download
        </a>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatFileSize(size: number) {
  if (size === 0) return "Unknown size";
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
