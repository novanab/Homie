import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from './lib/supabase';

// ==========================================
// IKON SVG INLINE
// ==========================================
const Icon = ({ path, size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {path}
  </svg>
);

const Icons = {
  Home: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </>
      }
    />
  ),
  Building: (p) => (
    <Icon
      {...p}
      path={
        <>
          <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01" />
          <path d="M16 6h.01" />
          <path d="M12 6h.01" />
          <path d="M12 10h.01" />
          <path d="M12 14h.01" />
          <path d="M16 10h.01" />
          <path d="M16 14h.01" />
          <path d="M8 10h.01" />
          <path d="M8 14h.01" />
        </>
      }
    />
  ),
  Wallet: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
          <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </>
      }
    />
  ),
  User: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </>
      }
    />
  ),
  Calendar: (p) => (
    <Icon
      {...p}
      path={
        <>
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
          <line x1="16" x2="16" y1="2" y2="6" />
          <line x1="8" x2="8" y1="2" y2="6" />
          <line x1="3" x2="21" y1="10" y2="10" />
        </>
      }
    />
  ),
  Receipt: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path d="M12 17.5v-11" />
        </>
      }
    />
  ),
  Users: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
      }
    />
  ),
  Plus: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </>
      }
    />
  ),
  X: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      }
    />
  ),
  Eye: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      }
    />
  ),
  EyeOff: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
          <line x1="2" x2="22" y1="2" y2="22" />
        </>
      }
    />
  ),
  Edit: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </>
      }
    />
  ),
  Trash2: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          <line x1="10" x2="10" y1="11" y2="17" />
          <line x1="14" x2="14" y1="11" y2="17" />
        </>
      }
    />
  ),
  RefreshCw: (p) => (
    <Icon
      {...p}
      path={
        <>
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </>
      }
    />
  ),
  ChevronDown: (p) => <Icon {...p} path={<polyline points="6 9 12 15 18 9" />} />,
  ChevronLeft: (p) => <Icon {...p} path={<polyline points="15 18 9 12 15 6" />} />,
  ChevronRight: (p) => <Icon {...p} path={<polyline points="9 18 15 12 9 6" />} />,
};

const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);

const formatDate = (d) => {
  if (!d) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(d));
  } catch {
    return d;
  }
};

const formatDateTimeId = (d) => {
  if (!d) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(d));
  } catch {
    return d;
  }
};

const toIsoDate = (dateObj) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const diffNights = (startIso, endIso) => {
  if (!startIso || !endIso) return 0;
  const a = new Date(`${startIso}T00:00:00`);
  const b = new Date(`${endIso}T00:00:00`);
  const ms = b - a;
  return ms > 0 ? Math.round(ms / 86400000) : 0;
};

const formatShortDateId = (iso) => {
  if (!iso) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${iso}T00:00:00`));
  } catch {
    return iso;
  }
};

const getYearMonthKey = (rawDate) => {
  if (!rawDate) return null;
  const dt = new Date(rawDate);
  if (Number.isNaN(dt.getTime())) return null;
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  return { year: String(year), monthKey: `${year}-${month}` };
};

const isOlderThanOneMonth = (entry) => {
  const raw = entry.entry_date || entry.created_at;
  if (!raw) return true;
  const base = new Date(raw);
  if (Number.isNaN(base.getTime())) return true;
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 1);
  return base < cutoff;
};

const getEditedLabel = (entry) => {
  if (!entry.updated_at || !entry.created_at) return null;
  const createdTs = new Date(entry.created_at).getTime();
  const updatedTs = new Date(entry.updated_at).getTime();
  if (Number.isNaN(createdTs) || Number.isNaN(updatedTs)) return null;
  if (Math.abs(updatedTs - createdTs) < 1000 && !entry.updated_by) return null;
  return `Diedit ${formatDateTimeId(entry.updated_at)}`;
};

const getBookingBarStyle = (status) => {
  if (status === 'checked_in') {
    return {
      bar: 'bg-slate-900 text-white border border-slate-900',
      badge: 'bg-emerald-400 text-slate-950',
    };
  }
  return {
    bar: 'bg-amber-500 text-slate-950 border border-amber-600/30',
    badge: 'bg-slate-950/15 text-slate-950',
  };
};

const buildCalendarMonthMeta = (monthOffset) => {
  const base = new Date();
  const dt = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const year = dt.getFullYear();
  const month = dt.getMonth();
  const firstDay = dt.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthStartIso = toIsoDate(new Date(year, month, 1));
  const monthEndIso = toIsoDate(new Date(year, month + 1, 1));
  const label = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(dt);

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ type: 'empty', key: `e-${year}-${month}-${i}` });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = toIsoDate(new Date(year, month, day));
    cells.push({ type: 'day', day, iso, key: iso });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ type: 'empty', key: `t-${year}-${month}-${cells.length}` });
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return { year, month, firstDay, daysInMonth, monthStartIso, monthEndIso, label, weeks };
};

const computeWeekLayouts = (weeks, filteredCalendarBookings) =>
  weeks.map((week, wIdx) => {
    const dayCells = week.filter((c) => c.type === 'day');
    if (dayCells.length === 0) {
      return { week, segments: [], overflowCounts: [0, 0, 0, 0, 0, 0, 0] };
    }

    const weekStartIso = dayCells[0].iso;
    const lastDayDt = new Date(`${dayCells[dayCells.length - 1].iso}T00:00:00`);
    lastDayDt.setDate(lastDayDt.getDate() + 1);
    const weekEndExclusiveIso = toIsoDate(lastDayDt);

    const overlapping = filteredCalendarBookings
      .filter((b) => b.check_in < weekEndExclusiveIso && b.check_out >= weekStartIso)
      .sort((a, b) => String(a.check_in).localeCompare(String(b.check_in)));

    const lanes = [];
    const segments = [];
    const overflowCounts = [0, 0, 0, 0, 0, 0, 0];

    overlapping.forEach((b) => {
      let firstDayCol = -1;
      let lastDayCol = -1;
      let hasCheckInInWeek = false;
      let hasCheckOutInWeek = false;

      for (let c = 0; c < 7; c++) {
        const cell = week[c];
        if (cell.type !== 'day') continue;
        if (cell.iso >= b.check_in && cell.iso <= b.check_out) {
          if (firstDayCol === -1) firstDayCol = c;
          lastDayCol = c;
        }
        if (cell.iso === b.check_in) hasCheckInInWeek = true;
        if (cell.iso === b.check_out) hasCheckOutInWeek = true;
      }
      if (firstDayCol === -1 || lastDayCol === -1) return;

      const startFrac = hasCheckInInWeek ? firstDayCol + 0.5 : firstDayCol;
      const endFrac = hasCheckOutInWeek ? lastDayCol + 0.5 : lastDayCol + 1;
      const spanFrac = endFrac - startFrac;
      if (spanFrac <= 0.1) return;

      const laneEndCol = Math.ceil(endFrac);
      let lane = lanes.findIndex((prevEnd) => prevEnd <= firstDayCol);
      if (lane === -1) {
        lane = lanes.length;
        lanes.push(laneEndCol);
      } else {
        lanes[lane] = Math.max(lanes[lane], laneEndCol);
      }

      if (lane < 2) {
        segments.push({
          booking: b,
          startFrac,
          spanFrac,
          lane,
          isActualCheckIn: hasCheckInInWeek,
          isActualCheckOut: hasCheckOutInWeek,
          isCheckoutOnlyPiece: !hasCheckInInWeek && hasCheckOutInWeek && spanFrac <= 0.6,
          key: `${wIdx}-${b.id}`,
        });
      } else {
        for (let c = firstDayCol; c <= lastDayCol; c++) {
          overflowCounts[c] += 1;
        }
      }
    });

    return { week, segments, overflowCounts };
  });

function MonthGridPanel({
  meta,
  filteredCalendarBookings,
  selectedCalendarDate,
  onSelectDate,
  canEditBookings,
  onEditBooking,
  onPrevMonth,
  onNextMonth,
}) {
  const layouts = useMemo(
    () => computeWeekLayouts(meta.weeks, filteredCalendarBookings),
    [meta.weeks, filteredCalendarBookings]
  );

  return (
    <div className="w-1/3 shrink-0 space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <button
          type="button"
          onClick={onPrevMonth}
          className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 shrink-0"
          aria-label="Bulan sebelumnya"
        >
          <Icons.ChevronLeft size={17} />
        </button>

        <div className="min-w-0 text-center">
          <h2 className="text-base font-bold text-slate-900 capitalize truncate">
            {meta.label}
          </h2>
          <p className="text-[12px] text-slate-500">geser untuk melihat bulan lainnya</p>
        </div>

        <button
          type="button"
          onClick={onNextMonth}
          className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 shrink-0"
          aria-label="Bulan berikutnya"
        >
          <Icons.ChevronRight size={17} />
        </button>
      </div>

      <div className="grid grid-cols-7 text-center text-[11px] font-bold text-slate-400">
        {['M', 'S', 'S', 'R', 'K', 'J', 'S'].map((d, i) => (
          <div key={`${d}-${i}`}>{d}</div>
        ))}
      </div>

      <div className="space-y-1">
        {layouts.map(({ week, segments, overflowCounts }, wIdx) => {
          const hasLanes = segments.length > 0;
          const hasSecondLane = segments.some((s) => s.lane >= 1);
          const barAreaHeight = hasSecondLane ? 54 : hasLanes ? 28 : 0;

          return (
            <div
              key={`week-${meta.year}-${meta.month}-${wIdx}`}
              className="relative rounded-xl border border-slate-100 bg-slate-50/40 overflow-hidden"
            >
              <div className="grid grid-cols-7">
                {week.map((cell, cIdx) => {
                  if (cell.type === 'empty') {
                    return (
                      <div
                        key={cell.key}
                        className="h-16 border-r last:border-r-0 border-slate-100/70"
                      />
                    );
                  }
                  const isSelected = selectedCalendarDate === cell.iso;
                  const extraCount = overflowCounts[cIdx] || 0;
                  const isCheckoutDay = filteredCalendarBookings.some(
                    (b) => b.check_out === cell.iso
                  );

                  return (
                    <button
                      key={cell.key}
                      type="button"
                      onClick={() => onSelectDate(cell.iso)}
                      className={`h-16 pt-1.5 px-1 flex flex-col items-center justify-between border-r last:border-r-0 border-slate-100/70 transition ${
                        isSelected
                          ? 'bg-amber-50/90 ring-1 ring-inset ring-slate-900/30'
                          : 'hover:bg-slate-100/60'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <span
                          className={`text-[12px] font-bold leading-none px-1.5 py-0.5 rounded-full ${
                            isSelected ? 'bg-slate-900 text-white' : 'text-slate-700'
                          }`}
                        >
                          {cell.day}
                        </span>
                        {isCheckoutDay && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-amber-500"
                            title="Ada check-out"
                          />
                        )}
                      </div>
                      {extraCount > 0 && (
                        <span className="text-[10px] font-bold text-slate-600 bg-slate-200/80 rounded-full px-1.5 leading-tight mb-0.5">
                          +{extraCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {barAreaHeight > 0 && (
                <div
                  className="pointer-events-none relative -mt-7 mb-1 mx-0.5"
                  style={{ height: barAreaHeight }}
                >
                  {segments.map((seg) => {
                    const style = getBookingBarStyle(seg.booking.status);
                    const initial = (seg.booking.guest_name || '?').trim().charAt(0).toUpperCase();
                    const leftPct = (seg.startFrac / 7) * 100;
                    const widthPct = (seg.spanFrac / 7) * 100;
                    const topPx = seg.lane * 28;

                    return (
                      <button
                        key={seg.key}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (canEditBookings) {
                            onEditBooking(seg.booking);
                          } else {
                            onSelectDate(seg.booking.check_in);
                          }
                        }}
                        style={{
                          left: `calc(${leftPct}% + 1px)`,
                          width: `calc(${widthPct}% - 2px)`,
                          top: `${topPx}px`,
                        }}
                        className={`pointer-events-auto absolute h-6 flex items-center gap-1 px-1.5 text-[11px] font-bold shadow-xs transition active:scale-[0.98] overflow-hidden ${
                          style.bar
                        } ${seg.isActualCheckIn ? 'rounded-l-full' : 'rounded-l-sm'} ${
                          seg.isActualCheckOut ? 'rounded-r-full' : 'rounded-r-sm'
                        }`}
                        title={`${seg.booking.guest_name} (${formatDate(seg.booking.check_in)} → ${formatDate(seg.booking.check_out)})`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full text-[9px] font-extrabold flex items-center justify-center shrink-0 ${style.badge}`}
                        >
                          {initial}
                        </span>
                        {seg.isCheckoutOnlyPiece ? (
                          <span className="text-[10px] leading-none opacity-85 shrink-0">↗</span>
                        ) : (
                          <span className="truncate">{seg.booking.guest_name}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AirbnbDateRangePicker({
  open,
  onClose,
  checkIn,
  checkOut,
  onSave,
  bookedRanges = [],
  baseRate = 0,
  isKost = false,
}) {
  const [draftIn, setDraftIn] = useState(checkIn || '');
  const [draftOut, setDraftOut] = useState(checkOut || '');
  const [rangeError, setRangeError] = useState('');

  useEffect(() => {
    if (open) {
      setDraftIn(checkIn || '');
      setDraftOut(checkOut || '');
      setRangeError('');
    }
  }, [open, checkIn, checkOut]);

  const months = useMemo(() => {
    const start = new Date();
    start.setDate(1);
    return Array.from({ length: 12 }, (_, idx) => {
      const dt = new Date(start.getFullYear(), start.getMonth() + idx, 1);
      const year = dt.getFullYear();
      const month = dt.getMonth();
      const firstDay = dt.getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const label = new Intl.DateTimeFormat('id-ID', {
        month: 'long',
        year: 'numeric',
      }).format(dt);
      return { key: `${year}-${month}`, year, month, firstDay, daysInMonth, label };
    });
  }, []);

  if (!open) return null;

  const isDateBooked = (iso) =>
    bookedRanges.some((b) => iso >= b.check_in && iso < b.check_out);

  const hasOverlapInRange = (startIso, endIso) =>
    bookedRanges.some((b) => b.check_in < endIso && b.check_out > startIso);

  const handleDayClick = (iso) => {
    setRangeError('');
    if (!draftIn || (draftIn && draftOut)) {
      if (isDateBooked(iso)) {
        setRangeError('Tanggal tersebut sudah terisi reservasi lain.');
        return;
      }
      setDraftIn(iso);
      setDraftOut('');
      return;
    }

    if (iso <= draftIn) {
      if (isDateBooked(iso)) {
        setRangeError('Tanggal tersebut sudah terisi reservasi lain.');
        return;
      }
      setDraftIn(iso);
      setDraftOut('');
      return;
    }

    if (hasOverlapInRange(draftIn, iso)) {
      setRangeError('Rentang melewati tanggal yang sudah terisi reservasi lain.');
      return;
    }
    setDraftOut(iso);
  };

  const nights = diffNights(draftIn, draftOut);
  const estTotal = !isKost && nights > 0 && baseRate > 0 ? nights * baseRate : 0;
  const dayNames = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

  return (
    <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90dvh] overflow-hidden safe-bottom">
        <div className="px-5 safe-top pb-3 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-700"
              aria-label="Tutup"
            >
              <Icons.X size={20} />
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftIn('');
                setDraftOut('');
                setRangeError('');
              }}
              className="text-sm font-semibold text-slate-700 underline underline-offset-2"
            >
              Hapus tanggal
            </button>
          </div>

          <div className="mt-3">
            <h3 className="text-2xl font-bold text-slate-900">
              {nights > 0
                ? `${nights} ${isKost ? 'hari' : 'malam'}`
                : draftIn
                  ? isKost
                    ? 'Pilih tanggal selesai'
                    : 'Pilih tanggal check-out'
                  : isKost
                    ? 'Pilih tanggal mulai'
                    : 'Pilih tanggal check-in'}
            </h3>
            <p className="text-[13px] text-slate-500 mt-1">
              {draftIn && draftOut
                ? `${formatShortDateId(draftIn)} – ${formatShortDateId(draftOut)}`
                : draftIn
                  ? `Mulai: ${formatShortDateId(draftIn)}`
                  : 'Ketuk tanggal masuk lalu tanggal keluar'}
            </p>
            {rangeError && (
              <p className="text-[13px] font-medium text-rose-600 mt-1.5">{rangeError}</p>
            )}
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 mt-4">
            {dayNames.map((d, i) => (
              <div key={`${d}-${i}`}>{d}</div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {months.map((m) => {
            const cells = [];
            for (let i = 0; i < m.firstDay; i++) {
              cells.push(<div key={`empty-${m.key}-${i}`} />);
            }
            for (let day = 1; day <= m.daysInMonth; day++) {
              const iso = toIsoDate(new Date(m.year, m.month, day));
              const isStart = draftIn === iso;
              const isEnd = draftOut === iso;
              const inRange = draftIn && draftOut && iso > draftIn && iso < draftOut;
              const booked = isDateBooked(iso);
              const disabled = booked && !(draftIn && !draftOut && iso > draftIn);

              cells.push(
                <div
                  key={iso}
                  className={`relative flex items-center justify-center h-11 ${
                    inRange
                      ? 'bg-slate-100'
                      : isStart && draftOut
                        ? 'bg-gradient-to-r from-transparent from-50% to-slate-100 to-50%'
                        : isEnd && draftIn
                          ? 'bg-gradient-to-l from-transparent from-50% to-slate-100 to-50%'
                          : ''
                  }`}
                >
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => handleDayClick(iso)}
                    className={`w-11 h-11 rounded-full text-[15px] font-semibold flex items-center justify-center transition ${
                      isStart || isEnd
                        ? 'bg-slate-900 text-white shadow-sm'
                        : disabled
                          ? 'text-slate-300 line-through cursor-not-allowed'
                          : 'text-slate-800 hover:bg-slate-200/70'
                    }`}
                  >
                    {day}
                  </button>
                </div>
              );
            }

            return (
              <div key={m.key}>
                <h4 className="text-base font-bold text-slate-900 mb-3 capitalize">{m.label}</h4>
                <div className="grid grid-cols-7 gap-y-1">{cells}</div>
              </div>
            );
          })}
        </div>

        <div className="px-5 py-4 border-t border-slate-100 bg-white flex items-center justify-between gap-3">
          <div className="min-w-0">
            {estTotal > 0 ? (
              <>
                <div className="text-base font-bold text-slate-900">{formatRupiah(estTotal)}</div>
                <div className="text-xs text-slate-500">Estimasi {nights} malam</div>
              </>
            ) : (
              <div className="text-[13px] text-slate-500">
                {nights > 0 ? `${nights} ${isKost ? 'hari' : 'malam'} dipilih` : 'Belum lengkap'}
              </div>
            )}
          </div>
          <button
            type="button"
            disabled={!draftIn || !draftOut}
            onClick={() => {
              onSave(draftIn, draftOut);
              onClose();
            }}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[15px] font-bold disabled:opacity-40 shrink-0"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Auth form
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const manageMenuRef = useRef(null);
  const accountMenuRef = useRef(null);
  const mainScrollRef = useRef(null);
  const touchStartYRef = useRef(null);
  const calSwipeRef = useRef({ x: 0, y: 0, active: false, locked: false });
  const calRafRef = useRef(null);
  const calCommitTimerRef = useRef(null);
  const calTrackWidthRef = useRef(0);
  const calContainerRef = useRef(null);

  // Layout & navigation
  const [activeTab, setActiveTab] = useState('overview');
  const [historyFilter, setHistoryFilter] = useState('all');
  const [showQuickModal, setShowQuickModal] = useState(false);
  const [quickModalMode, setQuickModalMode] = useState('menu');
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [accountPageOpen, setAccountPageOpen] = useState(false);
  const [manageMenuOpen, setManageMenuOpen] = useState(false);
  const [manageMode, setManageMode] = useState(null);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [datePickerTarget, setDatePickerTarget] = useState('create');
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showTopUpForm, setShowTopUpForm] = useState(false);
  const [topUpHistoryFilter, setTopUpHistoryFilter] = useState('all');
  const [hideAmounts, setHideAmounts] = useState(() => {
    try {
      return localStorage.getItem('catat_homestay_hide_amounts') === '1';
    } catch {
      return false;
    }
  });

  // Jadwal Kalender Airbnb (Track 3 Bulan Smooth)
  const [calendarMonthOffset, setCalendarMonthOffset] = useState(0);
  const [calendarSwipeOffset, setCalendarSwipeOffset] = useState(0);
  const [isCalendarDragging, setIsCalendarDragging] = useState(false);
  const [calendarCommitDir, setCalendarCommitDir] = useState(0);
  const [calendarUnitFilter, setCalendarUnitFilter] = useState('all');
  const [selectedCalendarDate, setSelectedCalendarDate] = useState('');
  const [editingBooking, setEditingBooking] = useState(null);
  const [editGuestName, setEditGuestName] = useState('');
  const [editGuestPhone, setEditGuestPhone] = useState('');
  const [editCheckIn, setEditCheckIn] = useState('');
  const [editCheckOut, setEditCheckOut] = useState('');
  const [editBookingStatus, setEditBookingStatus] = useState('confirmed');
  const [savingBooking, setSavingBooking] = useState(false);

  // Data
  const [memberships, setMemberships] = useState([]);
  const [propertyMembers, setPropertyMembers] = useState([]);
  const [profilesMap, setProfilesMap] = useState({});
  const [properties, setProperties] = useState([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState('');
  const [units, setUnits] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [ledger, setLedger] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);

  // Edit transaksi ledger
  const [editingEntry, setEditingEntry] = useState(null);
  const [editEntryAmount, setEditEntryAmount] = useState('');
  const [editEntryCategory, setEditEntryCategory] = useState('lainnya');
  const [editEntryDate, setEditEntryDate] = useState('');
  const [editEntryNotes, setEditEntryNotes] = useState('');
  const [savingEntry, setSavingEntry] = useState(false);

  // Forms: Properti baru & edit
  const [propName, setPropName] = useState('');
  const [propType, setPropType] = useState('kost');
  const [editingPropId, setEditingPropId] = useState(null);
  const [editingPropName, setEditingPropName] = useState('');

  // Forms: Kamar Kost (CRUD)
  const [newUnitName, setNewUnitName] = useState('');
  const [newUnitRate, setNewUnitRate] = useState('');
  const [newUnitBillingDay, setNewUnitBillingDay] = useState('1');
  const [editingUnitId, setEditingUnitId] = useState(null);
  const [editUnitName, setEditUnitName] = useState('');
  const [editUnitRate, setEditUnitRate] = useState('');
  const [editUnitBillingDay, setEditUnitBillingDay] = useState('1');

  // Forms: Reservasi / Penghuni
  const [bookingUnitId, setBookingUnitId] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [checkIn, setCheckIn] = useState(() => new Date().toISOString().slice(0, 10));
  const [checkOut, setCheckOut] = useState('');
  const [billingMonths, setBillingMonths] = useState('1');
  const [totalAmount, setTotalAmount] = useState('');
  const [depositAmount, setDepositAmount] = useState('');
  const [recordInitialCash, setRecordInitialCash] = useState(true);

  // Forms: Pengeluaran Staff
  const [expAmount, setExpAmount] = useState('');
  const [expCategory, setExpCategory] = useState('listrik');
  const [expNotes, setExpNotes] = useState('');

  // Forms: Pengeluaran Operasional Owner/Manager
  const [opExpAmount, setOpExpAmount] = useState('');
  const [opExpCategory, setOpExpCategory] = useState('laundry');
  const [opExpDate, setOpExpDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [opExpUnitId, setOpExpUnitId] = useState('');
  const [opExpNotes, setOpExpNotes] = useState('');

  // Forms: Gaji Staff (khusus Owner)
  const [salaryStaffId, setSalaryStaffId] = useState('');
  const [salaryAmount, setSalaryAmount] = useState('');
  const [salaryDate, setSalaryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [salaryNotes, setSalaryNotes] = useState('');

  // Forms: Top-up Budget
  const [topUpStaffId, setTopUpStaffId] = useState('');
  const [topUpAmount, setTopUpAmount] = useState('');
  const [topUpNotes, setTopUpNotes] = useState('');
  const [ignoreCarryover, setIgnoreCarryover] = useState(false);

  // Forms: Kelola Tim
  const [memberUserId, setMemberUserId] = useState('');
  const [memberRole, setMemberRole] = useState('staff');
  const [memberCanViewLedger, setMemberCanViewLedger] = useState(false);
  const [memberCanManageLedger, setMemberCanManageLedger] = useState(false);
  const [memberCanEditRates, setMemberCanEditRates] = useState(false);

  // Forms: Pengaturan Akun
  const [profileFullName, setProfileFullName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [accountEmail, setAccountEmail] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingEmail, setSavingEmail] = useState(false);

  const toggleHideAmounts = () => {
    setHideAmounts((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('catat_homestay_hide_amounts', next ? '1' : '0');
      } catch {}
      return next;
    });
  };

  const displayMoney = useCallback(
    (n) => (hideAmounts ? 'Rp •••••••' : formatRupiah(n)),
    [hideAmounts]
  );

  const showToast = useCallback((message, tone = 'ok') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, tone });
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  }, []);

  const setSmoothSwipeOffset = useCallback((val) => {
    if (calRafRef.current) cancelAnimationFrame(calRafRef.current);
    calRafRef.current = requestAnimationFrame(() => {
      setCalendarSwipeOffset(val);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (calRafRef.current) cancelAnimationFrame(calRafRef.current);
      if (calCommitTimerRef.current) clearTimeout(calCommitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!manageMenuOpen && !accountMenuOpen) return;
    const onDocClick = (e) => {
      if (manageMenuOpen && manageMenuRef.current && !manageMenuRef.current.contains(e.target)) {
        setManageMenuOpen(false);
      }
      if (accountMenuOpen && accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [manageMenuOpen, accountMenuOpen]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const nextSession = data.session ?? null;
      setSession(nextSession);
      setAccountEmail(nextSession?.user?.email || '');
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, next) => {
      const nextSession = next ?? null;
      setSession(nextSession);
      setAccountEmail(nextSession?.user?.email || '');
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const loadOwnProfile = useCallback(async (userId, fallbackEmail = '') => {
    if (!userId) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, email, full_name, phone')
        .eq('id', userId)
        .maybeSingle();
      if (error) return;
      if (data) {
        setProfileFullName(data.full_name || '');
        setProfilePhone(data.phone || '');
        setProfilesMap((prev) => ({ ...prev, [userId]: data }));
      } else if (fallbackEmail) {
        setAccountEmail(fallbackEmail);
      }
    } catch {}
  }, []);

  const loadBase = useCallback(
    async (userId) => {
      setLoading(true);
      try {
        const [memRes, propRes] = await Promise.all([
          supabase
            .from('property_members')
            .select('*')
            .eq('user_id', userId)
            .eq('is_active', true),
          supabase.from('properties').select('*').order('created_at', { ascending: true }),
        ]);
        if (memRes.error) throw memRes.error;
        if (propRes.error) throw propRes.error;

        const props = propRes.data || [];
        setMemberships(memRes.data || []);
        setProperties(props);
        setManageMode(props.length === 0 ? 'units' : null);
        setSelectedPropertyId((prev) =>
          props.some((p) => p.id === prev) ? prev : props[0]?.id || ''
        );
      } catch (err) {
        showToast(`Gagal memuat properti: ${err.message}`, 'error');
      } finally {
        setLoading(false);
      }
    },
    [showToast]
  );

  const loadPropertyData = useCallback(
    async (propertyId) => {
      if (!propertyId) return;
      setLoading(true);
      try {
        const [uRes, bRes, lRes, bgRes, mRes] = await Promise.all([
          supabase.from('units').select('*').eq('property_id', propertyId).order('name'),
          supabase
            .from('bookings')
            .select('*')
            .eq('property_id', propertyId)
            .order('check_in', { ascending: true }),
          supabase
            .from('ledger_entries')
            .select('*')
            .eq('property_id', propertyId)
            .order('entry_date', { ascending: false }),
          supabase
            .from('staff_budgets')
            .select('*')
            .eq('property_id', propertyId)
            .order('period_start', { ascending: false }),
          supabase
            .from('property_members')
            .select('*')
            .eq('property_id', propertyId)
            .order('created_at', { ascending: true }),
        ]);
        if (uRes.error) throw uRes.error;
        if (bRes.error) throw bRes.error;
        if (lRes.error) throw lRes.error;
        if (bgRes.error) throw bgRes.error;

        const ledgerRows = lRes.data || [];
        setUnits(uRes.data || []);
        setBookings(bRes.data || []);
        setLedger(ledgerRows);
        setBudgets(bgRes.data || []);

        const membersList = mRes.error ? [] : mRes.data || [];
        setPropertyMembers(membersList);

        const userIds = [
          ...new Set([
            ...membersList.map((m) => m.user_id).filter(Boolean),
            ...ledgerRows.map((e) => e.created_by).filter(Boolean),
          ]),
        ];
        if (userIds.length > 0) {
          const profRes = await supabase
            .from('profiles')
            .select('id, email, full_name, phone')
            .in('id', userIds);
          if (!profRes.error && profRes.data) {
            const nextMap = {};
            profRes.data.forEach((pr) => {
              nextMap[pr.id] = pr;
            });
            setProfilesMap((prev) => ({ ...prev, ...nextMap }));
            if (session?.user?.id && nextMap[session.user.id]) {
              setProfileFullName(nextMap[session.user.id].full_name || '');
              setProfilePhone(nextMap[session.user.id].phone || '');
            }
          }
        }
      } catch (err) {
        showToast(`Gagal memuat data: ${err.message}`, 'error');
      } finally {
        setLoading(false);
      }
    },
    [session?.user?.id, showToast]
  );

  const handleManualRefresh = useCallback(async () => {
    if (!session?.user?.id || isRefreshing) return;
    setIsRefreshing(true);
    try {
      await loadBase(session.user.id);
      if (selectedPropertyId) {
        await loadPropertyData(selectedPropertyId);
      }
      showToast('Data diperbarui.');
    } finally {
      setIsRefreshing(false);
      setPullDistance(0);
    }
  }, [session?.user?.id, isRefreshing, loadBase, selectedPropertyId, loadPropertyData, showToast]);

  const handleTouchStart = (e) => {
    if (isRefreshing || calSwipeRef.current.active) return;
    const el = mainScrollRef.current;
    if (el && el.scrollTop <= 0) {
      touchStartYRef.current = e.touches[0].clientY;
    } else {
      touchStartYRef.current = null;
    }
  };

  const handleTouchMove = (e) => {
    if (calSwipeRef.current.active || touchStartYRef.current === null || isRefreshing) return;
    const el = mainScrollRef.current;
    if (!el || el.scrollTop > 0) {
      touchStartYRef.current = null;
      setPullDistance(0);
      return;
    }
    const delta = e.touches[0].clientY - touchStartYRef.current;
    if (delta > 0) {
      setPullDistance(Math.min(110, delta * 0.55));
    }
  };

  const handleTouchEnd = () => {
    if (touchStartYRef.current === null) return;
    touchStartYRef.current = null;
    if (pullDistance >= 62) {
      handleManualRefresh();
    } else {
      setPullDistance(0);
    }
  };

  useEffect(() => {
    if (session?.user?.id) {
      loadOwnProfile(session.user.id, session.user.email || '');
      loadBase(session.user.id);
    } else {
      setMemberships([]);
      setProperties([]);
      setSelectedPropertyId('');
      setProfileFullName('');
      setProfilePhone('');
      setAccountPageOpen(false);
    }
  }, [session?.user?.id, session?.user?.email, loadOwnProfile, loadBase]);

  useEffect(() => {
    if (selectedPropertyId) {
      setEditingPropId(null);
      setEditingUnitId(null);
      setEditingEntry(null);
      setEditingBooking(null);
      setCalendarUnitFilter('all');
      setSelectedCalendarDate('');
      setShowTopUpForm(false);
      setTopUpHistoryFilter('all');
      loadPropertyData(selectedPropertyId);
    }
  }, [selectedPropertyId, loadPropertyData]);

  useEffect(() => {
    if (units.length > 0 && !units.some((u) => u.id === bookingUnitId)) {
      setBookingUnitId(units[0].id);
    } else if (units.length === 0) {
      setBookingUnitId('');
    }
  }, [units, bookingUnitId]);

  const currentProperty = useMemo(
    () => properties.find((p) => p.id === selectedPropertyId) || null,
    [properties, selectedPropertyId]
  );

  const currentMember = useMemo(
    () => memberships.find((m) => m.property_id === selectedPropertyId) || null,
    [memberships, selectedPropertyId]
  );

  const isKostProperty = currentProperty?.business_type === 'kost';
  const isOwner =
    currentMember?.role === 'owner' ||
    Boolean(session?.user?.id && currentProperty?.owner_user_id === session.user.id);
  const isManager = !isOwner && currentMember?.role === 'manager';
  const isStaff = !isOwner && !isManager && currentMember?.role === 'staff';
  const canEditProperty = isOwner || isManager;
  const canEditUnits = isOwner || (isManager && Boolean(currentMember?.can_edit_rates));
  const canManageBudget =
    isOwner || (isManager && Boolean(currentMember?.can_manage_ledger));
  const canEditBookings = isOwner || isManager;

  const bookingSummary = useMemo(() => {
    const checkedIn = bookings.filter((b) => b.status === 'checked_in').length;
    const upcoming = bookings.filter((b) => b.status === 'confirmed').length;
    return { checkedIn, upcoming, activeTotal: checkedIn + upcoming };
  }, [bookings]);

  const selectedBookingUnit = useMemo(
    () =>
      units.find((u) => u.id === (isKostProperty ? bookingUnitId : units[0]?.id)) || null,
    [units, isKostProperty, bookingUnitId]
  );

  const bookedRangesForPicker = useMemo(() => {
    if (datePickerTarget === 'edit' && editingBooking) {
      return bookings.filter(
        (b) =>
          b.id !== editingBooking.id &&
          b.status !== 'cancelled' &&
          (!editingBooking.unit_id || b.unit_id === editingBooking.unit_id)
      );
    }
    const targetId = isKostProperty ? bookingUnitId : units[0]?.id;
    return bookings.filter(
      (b) => b.status !== 'cancelled' && (!targetId || b.unit_id === targetId)
    );
  }, [datePickerTarget, editingBooking, bookings, isKostProperty, bookingUnitId, units]);

  const openManageMode = (mode) => {
    setManageMode(mode);
    setManageMenuOpen(false);
    setAccountMenuOpen(false);
    setAccountPageOpen(false);
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setManageMode(null);
    setManageMenuOpen(false);
    setAccountMenuOpen(false);
    setAccountPageOpen(false);
  };

  const openQuickActionModal = () => {
    setAccountPageOpen(false);
    setQuickModalMode(isStaff ? 'expense' : 'menu');
    setShowQuickModal(true);
  };

  const payableTeamMembers = useMemo(
    () =>
      propertyMembers.filter(
        (m) =>
          (m.role === 'staff' || m.role === 'manager') &&
          m.is_active &&
          m.user_id !== session?.user?.id
      ),
    [propertyMembers, session?.user?.id]
  );

  useEffect(() => {
    if (
      payableTeamMembers.length > 0 &&
      !payableTeamMembers.some((m) => m.user_id === topUpStaffId)
    ) {
      setTopUpStaffId(payableTeamMembers[0].user_id);
    }
  }, [payableTeamMembers, topUpStaffId]);

  useEffect(() => {
    if (
      payableTeamMembers.length > 0 &&
      !payableTeamMembers.some((m) => m.user_id === salaryStaffId)
    ) {
      setSalaryStaffId(payableTeamMembers[0].user_id);
    }
  }, [payableTeamMembers, salaryStaffId]);

  const getMemberLabel = useCallback(
    (userId) => {
      if (!userId) return 'Tidak diketahui';
      const p = profilesMap[userId];
      if (p?.full_name) return p.full_name;
      if (p?.email) return p.email;
      return userId.slice(0, 8);
    },
    [profilesMap]
  );

  const openTopUpForMember = (userId = '') => {
    if (userId) setTopUpStaffId(userId);
    setShowTopUpForm(true);
  };

  const prevCalendarMeta = useMemo(
    () => buildCalendarMonthMeta(calendarMonthOffset - 1),
    [calendarMonthOffset]
  );
  const calendarMeta = useMemo(
    () => buildCalendarMonthMeta(calendarMonthOffset),
    [calendarMonthOffset]
  );
  const nextCalendarMeta = useMemo(
    () => buildCalendarMonthMeta(calendarMonthOffset + 1),
    [calendarMonthOffset]
  );

  const filteredCalendarBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (b.status === 'cancelled') return false;
      if (isKostProperty && calendarUnitFilter !== 'all') {
        return b.unit_id === calendarUnitFilter;
      }
      return true;
    });
  }, [bookings, isKostProperty, calendarUnitFilter]);

  const bookingsInViewedMonth = useMemo(() => {
    return filteredCalendarBookings
      .filter((b) => b.check_in < calendarMeta.monthEndIso && b.check_out > calendarMeta.monthStartIso)
      .sort((a, b) => String(a.check_in).localeCompare(String(b.check_in)));
  }, [filteredCalendarBookings, calendarMeta.monthStartIso, calendarMeta.monthEndIso]);

  const displayedMonthBookings = useMemo(() => {
    if (!selectedCalendarDate) return bookingsInViewedMonth;
    return bookingsInViewedMonth.filter(
      (b) => selectedCalendarDate >= b.check_in && selectedCalendarDate <= b.check_out
    );
  }, [bookingsInViewedMonth, selectedCalendarDate]);

  const commitMonthStep = useCallback(
    (dir) => {
      if (calendarCommitDir !== 0) return;
      const width = calContainerRef.current?.clientWidth || 360;
      calTrackWidthRef.current = width;
      setIsCalendarDragging(false);
      setCalendarCommitDir(dir);
      setSmoothSwipeOffset(-dir * width);

      if (calCommitTimerRef.current) clearTimeout(calCommitTimerRef.current);
      calCommitTimerRef.current = window.setTimeout(() => {
        setCalendarMonthOffset((prev) => prev + dir);
        setSelectedCalendarDate('');
        setIsCalendarDragging(true);
        setCalendarSwipeOffset(0);
        setCalendarCommitDir(0);
        requestAnimationFrame(() => setIsCalendarDragging(false));
      }, 240);
    },
    [calendarCommitDir, setSmoothSwipeOffset]
  );

  const handleCalendarTouchStart = (e) => {
    if (calendarCommitDir !== 0) return;
    const t = e.touches[0];
    calTrackWidthRef.current = calContainerRef.current?.clientWidth || 360;
    calSwipeRef.current = { x: t.clientX, y: t.clientY, active: true, locked: false };
    setIsCalendarDragging(true);
    setPullDistance(0);
  };

  const handleCalendarTouchMove = (e) => {
    if (!calSwipeRef.current.active) return;
    const t = e.touches[0];
    const dx = t.clientX - calSwipeRef.current.x;
    const dy = t.clientY - calSwipeRef.current.y;

    if (!calSwipeRef.current.locked && Math.hypot(dx, dy) > 10) {
      calSwipeRef.current.locked = Math.abs(dx) > Math.abs(dy) * 1.15;
      if (!calSwipeRef.current.locked) {
        calSwipeRef.current.active = false;
        setIsCalendarDragging(false);
        return;
      }
    }

    if (calSwipeRef.current.locked) {
      const maxOffset = calTrackWidthRef.current * 0.95;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, dx));
      setSmoothSwipeOffset(clamped);
    }
  };

  const handleCalendarTouchEnd = (e) => {
    if (!calSwipeRef.current.active) {
      setIsCalendarDragging(false);
      return;
    }
    const t = e.changedTouches[0];
    const dx = t.clientX - calSwipeRef.current.x;
    const width = calTrackWidthRef.current || 360;
    calSwipeRef.current.active = false;
    setIsCalendarDragging(false);

    const threshold = Math.min(90, width * 0.24);
    if (calSwipeRef.current.locked && Math.abs(dx) >= threshold) {
      commitMonthStep(dx < 0 ? 1 : -1);
    } else {
      setSmoothSwipeOffset(0);
    }
  };

  const openEditBookingModal = (b) => {
    if (!canEditBookings) return;
    setEditingBooking(b);
    setEditGuestName(b.guest_name || '');
    setEditGuestPhone(b.guest_phone || '');
    setEditCheckIn(b.check_in || '');
    setEditCheckOut(b.check_out || '');
    setEditBookingStatus(b.status || 'confirmed');
  };

  const handleSaveEditedBooking = async (e) => {
    e.preventDefault();
    if (!editingBooking || !canEditBookings) return;
    if (!editCheckIn || !editCheckOut || editCheckOut <= editCheckIn) {
      return showToast('Tanggal check-out harus lebih besar dari check-in.', 'error');
    }

    const overlap =
      editBookingStatus !== 'cancelled' &&
      bookings.some(
        (b) =>
          b.id !== editingBooking.id &&
          b.status !== 'cancelled' &&
          (!editingBooking.unit_id || b.unit_id === editingBooking.unit_id) &&
          b.check_in < editCheckOut &&
          b.check_out > editCheckIn
      );
    if (overlap) {
      return showToast('Rentang tanggal bentrok dengan reservasi lain.', 'error');
    }

    setSavingBooking(true);
    try {
      const { data, error } = await supabase
        .from('bookings')
        .update({
          guest_name: editGuestName.trim(),
          guest_phone: editGuestPhone.trim(),
          check_in: editCheckIn,
          check_out: editCheckOut,
          status: editBookingStatus,
        })
        .eq('id', editingBooking.id)
        .select();
      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('Tidak ada baris yang ter-update (cek izin RLS booking).');
      }
      setEditingBooking(null);
      showToast('Jadwal reservasi diperbarui.');
      await loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal memperbarui reservasi: ${err.message}`, 'error');
    } finally {
      setSavingBooking(false);
    }
  };

  const ownStaffLedger = useMemo(() => {
    if (!session?.user?.id) return [];
    return ledger.filter(
      (e) =>
        e.created_by === session.user.id &&
        e.entry_type === 'expense' &&
        e.category !== 'gaji'
    );
  }, [ledger, session?.user?.id]);

  const ownStaffBudgets = useMemo(() => {
    if (!session?.user?.id) return [];
    return budgets.filter((b) => b.user_id === session.user.id);
  }, [budgets, session?.user?.id]);

  const activeStaffBudget = useMemo(() => {
    if (!session?.user?.id) return null;
    return ownStaffBudgets.find((b) => b.status === 'active') || ownStaffBudgets[0] || null;
  }, [ownStaffBudgets, session?.user?.id]);

  const staffBudgetSummary = useMemo(() => {
    const now = new Date();
    const currentYear = String(now.getFullYear());
    const currentMonthKey = `${currentYear}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const totalAllocated = ownStaffBudgets.reduce(
      (s, b) => s + Number(b.allocated_amount || 0),
      0
    );

    let totalSpent = 0;
    let monthlySpent = 0;
    let yearlySpent = 0;

    ownStaffLedger.forEach((e) => {
      const amt = Number(e.amount || 0);
      totalSpent += amt;
      const key = getYearMonthKey(e.entry_date || e.created_at);
      if (key?.year === currentYear) yearlySpent += amt;
      if (key?.monthKey === currentMonthKey) monthlySpent += amt;
    });

    const cumulativeCash = totalAllocated - totalSpent;
    const level = cumulativeCash < 0 ? 'over' : 'ok';

    return {
      totalAllocated,
      totalSpent,
      monthlySpent,
      yearlySpent,
      expenseCount: ownStaffLedger.length,
      cumulativeCash,
      currentYear,
      level,
    };
  }, [ownStaffBudgets, ownStaffLedger]);

  const pettyCashRecipientCards = useMemo(() => {
    const recipientIds = new Set(budgets.map((b) => b.user_id).filter(Boolean));
    propertyMembers
      .filter((m) => m.is_active && (m.role === 'staff' || m.role === 'manager'))
      .forEach((m) => recipientIds.add(m.user_id));

    return Array.from(recipientIds)
      .map((userId) => {
        const member = propertyMembers.find((m) => m.user_id === userId);
        const memberBudgets = budgets.filter((b) => b.user_id === userId);
        const totalAllocated = memberBudgets.reduce(
          (s, b) => s + Number(b.allocated_amount || 0),
          0
        );
        const memberExpenses = ledger.filter(
          (e) =>
            e.created_by === userId &&
            e.entry_type === 'expense' &&
            e.category !== 'gaji'
        );
        const totalSpent = memberExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
        return {
          userId,
          role: member?.role || 'staff',
          totalAllocated,
          totalSpent,
          cumulativeCashOnHand: totalAllocated - totalSpent,
          topUpCount: memberBudgets.length,
        };
      })
      .filter((row) => row.topUpCount > 0 || row.role === 'staff')
      .sort((a, b) => b.cumulativeCashOnHand - a.cumulativeCashOnHand);
  }, [propertyMembers, budgets, ledger]);

  const staffTopUpSummary = useMemo(() => {
    let grandTotal = 0;
    let grandSpent = 0;
    budgets.forEach((b) => {
      grandTotal += Number(b.allocated_amount || 0);
    });
    pettyCashRecipientCards.forEach((r) => {
      grandSpent += Number(r.totalSpent || 0);
    });
    return {
      grandTotal,
      grandSpent,
      grandCashOnHand: grandTotal - grandSpent,
    };
  }, [budgets, pettyCashRecipientCards]);

  const filteredTopUpHistory = useMemo(() => {
    if (topUpHistoryFilter === 'all') return budgets;
    return budgets.filter((b) => b.user_id === topUpHistoryFilter);
  }, [budgets, topUpHistoryFilter]);

  const ledgerSummary = useMemo(() => {
    let income = 0;
    let expense = 0;
    ledger.forEach((e) => {
      if (e.entry_type === 'rent_in' || e.entry_type === 'deposit_in') {
        income += Number(e.amount || 0);
      } else {
        expense += Number(e.amount || 0);
      }
    });
    return { income, expense, net: income - expense };
  }, [ledger]);

  const visibleLedger = useMemo(
    () => (isStaff ? ownStaffLedger : ledger),
    [isStaff, ownStaffLedger, ledger]
  );

  const filteredLedger = useMemo(() => {
    if (historyFilter === 'income') {
      return visibleLedger.filter(
        (e) => e.entry_type === 'rent_in' || e.entry_type === 'deposit_in'
      );
    }
    if (historyFilter === 'expense') {
      return visibleLedger.filter(
        (e) => e.entry_type !== 'rent_in' && e.entry_type !== 'deposit_in'
      );
    }
    return visibleLedger;
  }, [visibleLedger, historyFilter]);

  const openEditEntryModal = (entry) => {
    if (entry.created_by !== session?.user?.id) {
      return showToast('Hanya pembuat transaksi yang bisa mengedit.', 'error');
    }
    setEditingEntry(entry);
    setEditEntryAmount(String(entry.amount ?? ''));
    setEditEntryCategory(entry.category || 'lainnya');
    setEditEntryDate(entry.entry_date || new Date().toISOString().slice(0, 10));
    setEditEntryNotes(entry.notes || '');
  };

  const handleSaveEditedEntry = async (e) => {
    e.preventDefault();
    if (!editingEntry || !session?.user?.id) return;
    if (editingEntry.created_by !== session.user.id) {
      return showToast('Hanya pembuat transaksi yang bisa mengedit.', 'error');
    }
    const amt = Number(editEntryAmount);
    if (!(amt > 0)) return showToast('Nominal harus lebih dari 0.', 'error');

    setSavingEntry(true);
    try {
      const { error } = await supabase
        .from('ledger_entries')
        .update({
          amount: amt,
          category: editEntryCategory,
          entry_date: editEntryDate,
          notes: editEntryNotes.trim(),
          updated_by: session.user.id,
        })
        .eq('id', editingEntry.id)
        .eq('created_by', session.user.id);
      if (error) throw error;
      setEditingEntry(null);
      showToast('Transaksi diperbarui.');
      await loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal mengedit transaksi: ${err.message}`, 'error');
    } finally {
      setSavingEntry(false);
    }
  };

  const handleDeleteLedgerEntry = async (entry) => {
    if (!session?.user?.id || entry.created_by !== session.user.id) {
      return showToast('Hanya pembuat transaksi yang bisa menghapus.', 'error');
    }
    if (isOlderThanOneMonth(entry)) {
      return showToast(
        'Transaksi lebih dari 1 bulan sudah tutup buku dan tidak bisa dihapus.',
        'error'
      );
    }
    const ok = window.confirm(
      `Hapus transaksi "${entry.category || entry.entry_type}" (${formatRupiah(entry.amount)})?`
    );
    if (!ok) return;

    try {
      const { error } = await supabase
        .from('ledger_entries')
        .delete()
        .eq('id', entry.id)
        .eq('created_by', session.user.id);
      if (error) throw error;
      showToast('Transaksi dihapus.');
      await loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal menghapus transaksi: ${err.message}`, 'error');
    }
  };

  const handleCopyUuid = async () => {
    const uid = session?.user?.id;
    if (!uid) return;
    try {
      await navigator.clipboard.writeText(uid);
      showToast('UUID akun berhasil disalin.');
    } catch {
      showToast('Gagal menyalin UUID.', 'error');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!session?.user?.id) return;
    setSavingProfile(true);
    try {
      const payload = {
        full_name: profileFullName.trim(),
        phone: profilePhone.trim(),
      };
      const { error } = await supabase
        .from('profiles')
        .update(payload)
        .eq('id', session.user.id);
      if (error) throw error;
      setProfilesMap((prev) => ({
        ...prev,
        [session.user.id]: {
          ...(prev[session.user.id] || { id: session.user.id, email: session.user.email || '' }),
          ...payload,
        },
      }));
      showToast('Profil (nama & no. telepon) berhasil disimpan.');
    } catch (err) {
      showToast(`Gagal menyimpan profil: ${err.message}`, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdateEmail = async (e) => {
    e.preventDefault();
    const nextEmail = accountEmail.trim();
    if (!nextEmail) return showToast('Email tidak boleh kosong.', 'error');
    if (nextEmail === session?.user?.email) {
      return showToast('Email sudah sama dengan yang aktif.');
    }
    setSavingEmail(true);
    try {
      const { error } = await supabase.auth.updateUser({ email: nextEmail });
      if (error) throw error;
      showToast('Permintaan ganti email dikirim. Cek kotak masuk email baru untuk konfirmasi.');
    } catch (err) {
      showToast(`Gagal mengganti email: ${err.message}`, 'error');
    } finally {
      setSavingEmail(false);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      const fn =
        authMode === 'login'
          ? supabase.auth.signInWithPassword({ email, password })
          : supabase.auth.signUp({ email, password });
      const { error } = await fn;
      if (error) throw error;
      showToast(
        authMode === 'login'
          ? 'Berhasil masuk.'
          : 'Akun dibuat. Cek email bila verifikasi aktif.'
      );
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  // ==========================================
  // CRUD PROPERTI & KAMAR KOST
  // ==========================================
  const handleCreateProperty = async (e) => {
    e.preventDefault();
    if (!propName.trim() || !session?.user?.id) return;
    try {
      const bookingMode = propType === 'villa' ? 'full_unit' : 'per_room';
      const { data, error } = await supabase
        .from('properties')
        .insert({
          owner_user_id: session.user.id,
          name: propName.trim(),
          business_type: propType,
          booking_mode: bookingMode,
        })
        .select()
        .single();
      if (error) throw error;

      if (propType === 'villa') {
        await supabase.from('units').insert({
          property_id: data.id,
          name: data.name,
          unit_kind: 'entire_home',
          billing_cycle: 'nightly',
          capacity: 4,
          base_rate: 0,
        });
      }

      setPropName('');
      showToast('Properti berhasil dibuat.');
      await loadBase(session.user.id);
      setSelectedPropertyId(data.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleSavePropertyName = async (propId) => {
    const trimmed = editingPropName.trim();
    if (!trimmed) return showToast('Nama properti tidak boleh kosong.', 'error');
    try {
      const { error } = await supabase
        .from('properties')
        .update({ name: trimmed })
        .eq('id', propId);
      if (error) throw error;
      setEditingPropId(null);
      setEditingPropName('');
      showToast('Nama properti diperbarui.');
      await loadBase(session.user.id);
    } catch (err) {
      showToast(`Gagal mengubah nama: ${err.message}`, 'error');
    }
  };

  const handleDeleteProperty = async (prop) => {
    if (!isOwner) return showToast('Hanya owner yang bisa menghapus properti.', 'error');
    const ok = window.confirm(
      `Hapus properti "${prop.name}"? Jika masih ada reservasi atau kas terkait, penghapusan bisa ditolak database.`
    );
    if (!ok) return;
    try {
      const { error } = await supabase.from('properties').delete().eq('id', prop.id);
      if (error) throw error;
      showToast(`Properti "${prop.name}" dihapus.`);
      await loadBase(session.user.id);
    } catch (err) {
      showToast(
        `Tidak bisa menghapus properti: ${err.message}. Pastikan tidak ada riwayat transaksi aktif.`,
        'error'
      );
    }
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    if (!currentProperty || !isKostProperty || !newUnitName.trim()) return;
    if (!canEditUnits) return showToast('Tidak ada izin menambah kamar.', 'error');
    try {
      const { error } = await supabase.from('units').insert({
        property_id: currentProperty.id,
        name: newUnitName.trim(),
        unit_kind: 'room',
        billing_cycle: 'monthly',
        billing_day: Math.min(28, Math.max(1, Number(newUnitBillingDay) || 1)),
        base_rate: Number(newUnitRate) || 0,
      });
      if (error) throw error;
      setNewUnitName('');
      setNewUnitRate('');
      showToast('Kamar Kost ditambahkan.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const startEditRoom = (unit) => {
    setEditingUnitId(unit.id);
    setEditUnitName(unit.name);
    setEditUnitRate(String(unit.base_rate ?? 0));
    setEditUnitBillingDay(String(unit.billing_day ?? 1));
  };

  const handleSaveRoom = async (unitId) => {
    const trimmed = editUnitName.trim();
    if (!trimmed) return showToast('Nama kamar tidak boleh kosong.', 'error');
    if (!canEditUnits) return showToast('Tidak ada izin mengubah kamar.', 'error');
    try {
      const { error } = await supabase
        .from('units')
        .update({
          name: trimmed,
          base_rate: Number(editUnitRate) || 0,
          billing_day: Math.min(28, Math.max(1, Number(editUnitBillingDay) || 1)),
        })
        .eq('id', unitId);
      if (error) throw error;
      setEditingUnitId(null);
      showToast('Kamar diperbarui.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal memperbarui kamar: ${err.message}`, 'error');
    }
  };

  const handleDeleteRoom = async (unit) => {
    if (!isOwner) return showToast('Hanya owner yang bisa menghapus kamar.', 'error');
    const ok = window.confirm(`Hapus kamar "${unit.name}"?`);
    if (!ok) return;
    try {
      const { error } = await supabase.from('units').delete().eq('id', unit.id);
      if (error) throw error;
      showToast(`Kamar "${unit.name}" dihapus.`);
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(
        `Gagal menghapus kamar: ${err.message}. Kamar yang sudah punya riwayat booking/kas tidak bisa dihapus langsung.`,
        'error'
      );
    }
  };

  // ==========================================
  // BOOKING, PENGELUARAN OPERASIONAL, GAJI, BUDGET & TIM
  // ==========================================
  const handleCreateBooking = async (e) => {
    e.preventDefault();
    if (!currentProperty || !guestName.trim() || !checkIn || !checkOut) return;
    const targetUnitId = isKostProperty ? bookingUnitId : units[0]?.id || '';
    if (isKostProperty && !targetUnitId) {
      return showToast('Tambahkan kamar Kost terlebih dahulu di Kelola Unit.', 'error');
    }
    if (checkOut <= checkIn) {
      return showToast('Tanggal keluar / akhir harus lebih besar dari tanggal masuk.', 'error');
    }

    try {
      const unit = units.find((u) => u.id === targetUnitId);
      const months = isKostProperty ? Math.max(1, Number(billingMonths) || 1) : 1;
      const total = Number(totalAmount) || Number(unit?.base_rate || 0) * months;
      const deposit = Number(depositAmount) || 0;

      const overlap =
        targetUnitId &&
        bookings.some(
          (b) =>
            b.unit_id === targetUnitId &&
            b.status !== 'cancelled' &&
            b.check_in < checkOut &&
            b.check_out > checkIn
        );
      if (overlap) {
        return showToast('Tanggal bentrok dengan reservasi aktif pada unit ini.', 'error');
      }

      const checkInDate = new Date(`${checkIn}T00:00:00`);
      const paidUntil = isKostProperty
        ? new Date(checkInDate.setMonth(checkInDate.getMonth() + months))
            .toISOString()
            .slice(0, 10)
        : null;

      const { data: created, error } = await supabase
        .from('bookings')
        .insert({
          property_id: currentProperty.id,
          unit_id: targetUnitId || null,
          guest_name: guestName.trim(),
          guest_phone: guestPhone.trim(),
          check_in: checkIn,
          check_out: checkOut,
          status: 'confirmed',
          billing_cycle: isKostProperty ? 'monthly' : 'nightly',
          billing_months: months,
          total_amount: total,
          deposit_amount: deposit,
          deposit_status: deposit > 0 && recordInitialCash ? 'held' : 'unpaid',
          paid_until: paidUntil,
          created_by: session.user.id,
        })
        .select()
        .single();
      if (error) throw error;

      if (recordInitialCash) {
        const entries = [];
        if (total > 0) {
          entries.push({
            property_id: currentProperty.id,
            unit_id: targetUnitId || null,
            booking_id: created.id,
            entry_type: 'rent_in',
            category: 'sewa',
            amount: total,
            entry_date: checkIn,
            period_month: isKostProperty ? `${checkIn.slice(0, 7)}-01` : null,
            notes: `Sewa ${guestName.trim()}`,
            created_by: session.user.id,
          });
        }
        if (deposit > 0) {
          entries.push({
            property_id: currentProperty.id,
            unit_id: targetUnitId || null,
            booking_id: created.id,
            entry_type: 'deposit_in',
            category: 'deposit',
            amount: deposit,
            entry_date: checkIn,
            notes: `Deposit ${guestName.trim()}`,
            created_by: session.user.id,
          });
        }
        if (entries.length > 0) {
          const { error: ledgerErr } = await supabase.from('ledger_entries').insert(entries);
          if (ledgerErr) throw ledgerErr;
        }
      }

      setGuestName('');
      setGuestPhone('');
      setCheckOut('');
      setTotalAmount('');
      setDepositAmount('');
      setShowQuickModal(false);
      showToast(isKostProperty ? 'Penghuni kost tersimpan.' : 'Reservasi vila tersimpan.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdateBookingStatus = async (bookingId, nextStatus) => {
    if (!canEditBookings) return showToast('Hanya owner/manager yang bisa mengubah status.', 'error');
    try {
      const { data, error } = await supabase
        .from('bookings')
        .update({ status: nextStatus })
        .eq('id', bookingId)
        .select();
      if (error) throw error;
      if (!data || data.length === 0) {
        throw new Error('Tidak ada baris yang ter-update.');
      }
      showToast(`Status diubah menjadi ${nextStatus}.`);
      await loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleStaffExpense = async (e) => {
    e.preventDefault();
    const amount = Number(expAmount);
    if (!currentProperty || !session?.user?.id || !(amount > 0)) return;
    const todayIso = new Date().toISOString().slice(0, 10);
    try {
      const { error } = await supabase.from('ledger_entries').insert({
        property_id: currentProperty.id,
        budget_id: activeStaffBudget?.id || null,
        entry_type: 'expense',
        category: expCategory,
        amount,
        entry_date: todayIso,
        notes: expNotes.trim(),
        created_by: session.user.id,
      });
      if (error) throw error;
      setExpAmount('');
      setExpNotes('');
      setShowQuickModal(false);
      showToast('Pengeluaran tercatat.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleOperationalExpense = async (e) => {
    e.preventDefault();
    const amount = Number(opExpAmount);
    if (!currentProperty || !session?.user?.id || !(amount > 0)) return;
    try {
      const { error } = await supabase.from('ledger_entries').insert({
        property_id: currentProperty.id,
        unit_id: isKostProperty && opExpUnitId ? opExpUnitId : null,
        entry_type: 'expense',
        category: opExpCategory,
        amount,
        entry_date: opExpDate,
        notes: opExpNotes.trim(),
        created_by: session.user.id,
      });
      if (error) throw error;
      setOpExpAmount('');
      setOpExpNotes('');
      setOpExpUnitId('');
      setShowQuickModal(false);
      showToast('Pengeluaran operasional tercatat.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal mencatat pengeluaran: ${err.message}`, 'error');
    }
  };

  const handleRecordSalary = async (e) => {
    e.preventDefault();
    if (!isOwner) return showToast('Hanya owner yang bisa mencatat gaji staff.', 'error');
    const amount = Number(salaryAmount);
    if (!currentProperty || !session?.user?.id || !(amount > 0)) return;
    try {
      const staffLabel = salaryStaffId ? getMemberLabel(salaryStaffId) : '';
      const rawNote = salaryNotes.trim();
      const combinedNotes = [staffLabel ? `Gaji: ${staffLabel}` : 'Gaji Staff', rawNote]
        .filter(Boolean)
        .join(' • ');

      const { error } = await supabase.from('ledger_entries').insert({
        property_id: currentProperty.id,
        entry_type: 'expense',
        category: 'gaji',
        amount,
        entry_date: salaryDate,
        period_month: salaryDate ? `${salaryDate.slice(0, 7)}-01` : null,
        notes: combinedNotes,
        created_by: session.user.id,
      });
      if (error) throw error;
      setSalaryAmount('');
      setSalaryNotes('');
      setShowQuickModal(false);
      showToast('Pembayaran gaji staff tercatat.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(`Gagal mencatat gaji: ${err.message}`, 'error');
    }
  };

  const handleTopUp = async (e) => {
    e.preventDefault();
    if (!currentProperty || !topUpStaffId || !(Number(topUpAmount) > 0)) return;
    try {
      const { error } = await supabase.rpc('top_up_staff_budget', {
        p_property_id: currentProperty.id,
        p_staff_user_id: topUpStaffId.trim(),
        p_allocated_amount: Number(topUpAmount),
        p_notes: topUpNotes.trim(),
        p_ignore_carryover: ignoreCarryover,
      });
      if (error) throw error;
      setTopUpAmount('');
      setTopUpNotes('');
      setIgnoreCarryover(false);
      setShowTopUpForm(false);
      showToast('Top-up budget berhasil.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddOrUpdateMember = async (e) => {
    e.preventDefault();
    if (!currentProperty || !memberUserId.trim()) return;
    const cleanId = memberUserId.trim();
    if (cleanId === session?.user?.id && memberRole !== 'owner') {
      return showToast('Akun owner tidak bisa diubah menjadi staff/manager.', 'error');
    }
    const isOwnerRole = memberRole === 'owner';
    try {
      const { error } = await supabase.from('property_members').upsert(
        {
          property_id: currentProperty.id,
          user_id: cleanId,
          role: memberRole,
          can_view_ledger: isOwnerRole ? true : memberCanViewLedger,
          can_manage_ledger: isOwnerRole ? true : memberCanManageLedger,
          can_edit_rates: isOwnerRole ? true : memberCanEditRates,
          is_active: true,
        },
        { onConflict: 'property_id,user_id' }
      );
      if (error) throw error;
      setMemberUserId('');
      showToast('Anggota tim disimpan.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleMemberField = async (member, patch) => {
    try {
      const { error } = await supabase
        .from('property_members')
        .update(patch)
        .eq('id', member.id);
      if (error) throw error;
      showToast('Otorisasi anggota diperbarui.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRemoveMember = async (member) => {
    if (member.user_id === session.user.id) {
      return showToast('Tidak bisa menghapus akun owner sendiri.', 'error');
    }
    try {
      const { error } = await supabase.from('property_members').delete().eq('id', member.id);
      if (error) throw error;
      showToast('Anggota dihapus dari properti.');
      loadPropertyData(currentProperty.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[100dvh] bg-slate-50 flex items-center justify-center text-[15px] text-slate-500">
        Memuat Catat Homestay...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-[100dvh] overflow-x-hidden bg-slate-50 sm:bg-slate-200/70 flex items-center justify-center p-4 safe-top safe-bottom font-sans text-slate-900">
        <form
          onSubmit={handleAuth}
          className="w-full sm:max-w-sm bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 space-y-5"
        >
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600">
              <Icons.Building size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Catat Homestay</h1>
              <p className="text-[13px] text-slate-500 mt-1">
                {authMode === 'login'
                  ? 'Masuk ke akun pengelola / staff'
                  : 'Daftar akun pengelola baru'}
              </p>
            </div>
          </div>

          {toast && (
            <div
              className={`text-[13px] p-3 rounded-xl border ${
                toast.tone === 'error'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {toast.message}
            </div>
          )}

          <div className="space-y-3">
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-[15px] outline-none focus:bg-white focus:border-slate-400"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-[15px] outline-none focus:bg-white focus:border-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled={authBusy}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-60"
          >
            {authBusy ? 'Memproses...' : authMode === 'login' ? 'Masuk' : 'Daftar'}
          </button>

          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="w-full text-[13px] text-slate-600 font-medium underline"
          >
            {authMode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
          </button>
        </form>
      </div>
    );
  }

  const bookingFormContent = (
    <form onSubmit={handleCreateBooking} className="space-y-3">
      {isKostProperty && (
        <select
          value={bookingUnitId}
          onChange={(e) => setBookingUnitId(e.target.value)}
          disabled={units.length === 0}
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px] disabled:opacity-60"
        >
          {units.length === 0 ? (
            <option value="">Belum ada kamar Kost terdaftar</option>
          ) : (
            units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({formatRupiah(u.base_rate)}/bln)
              </option>
            ))
          )}
        </select>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          required
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder={isKostProperty ? 'Nama penghuni' : 'Nama tamu'}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <input
          value={guestPhone}
          onChange={(e) => setGuestPhone(e.target.value)}
          placeholder="No. HP / WA"
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setDatePickerTarget('create');
          setDatePickerOpen(true);
        }}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-3 text-left transition flex items-center justify-between gap-2"
      >
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isKostProperty ? 'Periode Sewa' : 'Tgl Reservasi'}
          </div>
          <div
            className={`text-[15px] font-medium mt-0.5 truncate ${
              checkIn && checkOut ? 'text-slate-900' : 'text-slate-500'
            }`}
          >
            {checkIn && checkOut
              ? `${formatDate(checkIn)} – ${formatDate(checkOut)}`
              : checkIn
                ? `${formatDate(checkIn)} – Pilih tgl selesai`
                : isKostProperty
                  ? 'Pilih tanggal mulai – selesai'
                  : 'Pilih tanggal check-in – check-out'}
          </div>
        </div>
        {checkIn && checkOut && !isKostProperty ? (
          <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs font-bold shrink-0">
            {diffNights(checkIn, checkOut)} mlm
          </span>
        ) : (
          <Icons.Calendar size={18} className="text-slate-400 shrink-0" />
        )}
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="number"
          min="0"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          placeholder={isKostProperty ? 'Total sewa (Rp)' : 'Total menginap (Rp)'}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <input
          type="number"
          min="0"
          value={depositAmount}
          onChange={(e) => setDepositAmount(e.target.value)}
          placeholder="Deposit (Rp)"
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
      </div>
      {isKostProperty && (
        <input
          type="number"
          min="1"
          value={billingMonths}
          onChange={(e) => setBillingMonths(e.target.value)}
          placeholder="Durasi bayar awal (bulan)"
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
      )}
      <label className="flex items-center gap-2.5 text-[13px] text-slate-600">
        <input
          type="checkbox"
          checked={recordInitialCash}
          onChange={(e) => setRecordInitialCash(e.target.checked)}
          className="w-4 h-4"
        />
        Catat sewa & deposit ke kas otomatis
      </label>
      <button
        disabled={isKostProperty && units.length === 0}
        className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-50"
      >
        Simpan {isKostProperty ? 'Penghuni' : 'Reservasi'}
      </button>
    </form>
  );

  const staffExpenseFormContent = (
    <form onSubmit={handleStaffExpense} className="space-y-3">
      <div className="flex gap-2">
        <input
          type="number"
          required
          min="1"
          value={expAmount}
          onChange={(e) => setExpAmount(e.target.value)}
          placeholder="Nominal (Rp)"
          className="flex-1 border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <select
          value={expCategory}
          onChange={(e) => setExpCategory(e.target.value)}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3 py-3 text-[15px]"
        >
          <option value="laundry">Laundry</option>
          <option value="listrik">Listrik</option>
          <option value="snack">Snack</option>
          <option value="air">Air</option>
          <option value="cleaning">Cleaning</option>
          <option value="maintenance">Maintenance</option>
          <option value="lainnya">Lainnya</option>
        </select>
      </div>
      <input
        value={expNotes}
        onChange={(e) => setExpNotes(e.target.value)}
        placeholder="Catatan belanja"
        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
      />
      <button className="w-full bg-amber-600 text-white rounded-xl py-3 text-[15px] font-bold">
        Simpan Pengeluaran
      </button>
    </form>
  );

  const operationalExpenseFormContent = (
    <form onSubmit={handleOperationalExpense} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <select
          value={opExpCategory}
          onChange={(e) => setOpExpCategory(e.target.value)}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3 py-3 text-[15px]"
        >
          <option value="laundry">Laundry</option>
          <option value="listrik">Listrik</option>
          <option value="snack">Snack</option>
          <option value="air">Air</option>
          <option value="cleaning">Cleaning</option>
          <option value="maintenance">Maintenance</option>
          <option value="lainnya">Lainnya</option>
        </select>
        <input
          type="date"
          required
          value={opExpDate}
          onChange={(e) => setOpExpDate(e.target.value)}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3 py-3 text-[15px]"
        />
      </div>
      <input
        type="number"
        required
        min="1"
        value={opExpAmount}
        onChange={(e) => setOpExpAmount(e.target.value)}
        placeholder="Nominal pengeluaran (Rp)"
        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
      />
      {isKostProperty && units.length > 0 && (
        <select
          value={opExpUnitId}
          onChange={(e) => setOpExpUnitId(e.target.value)}
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        >
          <option value="">Biaya bersama properti</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              Kamar: {u.name}
            </option>
          ))}
        </select>
      )}
      <input
        value={opExpNotes}
        onChange={(e) => setOpExpNotes(e.target.value)}
        placeholder="Catatan (mis. Token listrik bulan Des / Laundry sprei)"
        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
      />
      <button className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl py-3 text-[15px] font-bold">
        Simpan Pengeluaran Operasional
      </button>
    </form>
  );

  const salaryFormContent = (
    <form onSubmit={handleRecordSalary} className="space-y-3">
      {payableTeamMembers.length > 0 ? (
        <select
          value={salaryStaffId}
          onChange={(e) => setSalaryStaffId(e.target.value)}
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        >
          {payableTeamMembers.map((m) => (
            <option key={m.user_id} value={m.user_id}>
              {getMemberLabel(m.user_id)} ({m.role})
            </option>
          ))}
        </select>
      ) : (
        <p className="text-[13px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
          Belum ada anggota tim (staff/manager) terdaftar. Tulis nama penerima di kolom catatan.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="number"
          required
          min="1"
          value={salaryAmount}
          onChange={(e) => setSalaryAmount(e.target.value)}
          placeholder="Nominal gaji (Rp)"
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <input
          type="date"
          required
          value={salaryDate}
          onChange={(e) => setSalaryDate(e.target.value)}
          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
      </div>
      <input
        value={salaryNotes}
        onChange={(e) => setSalaryNotes(e.target.value)}
        placeholder="Catatan (mis. Gaji Des 2026 / Bonus)"
        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
      />
      <button className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-xl py-3 text-[15px] font-bold">
        Simpan Pembayaran Gaji
      </button>
    </form>
  );

  const renderBookingRow = (b) => {
    const unit = units.find((u) => u.id === b.unit_id);
    const label = isKostProperty ? unit?.name || 'Kamar' : currentProperty?.name || 'Vila';
    const isHighlighted =
      selectedCalendarDate &&
      selectedCalendarDate >= b.check_in &&
      selectedCalendarDate <= b.check_out;

    return (
      <li
        key={b.id}
        className={`py-3 px-2.5 -mx-2.5 rounded-xl flex items-center justify-between gap-2.5 transition ${
          isHighlighted ? 'bg-amber-50/80' : ''
        }`}
      >
        <div className="min-w-0">
          <div className="font-bold text-slate-900 truncate">
            {b.guest_name} • {label}
          </div>
          <div className="text-[13px] text-slate-500">
            {formatDate(b.check_in)} → {formatDate(b.check_out)} • {b.status}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {canEditBookings ? (
            <>
              {b.status === 'confirmed' && (
                <button
                  type="button"
                  onClick={() => handleUpdateBookingStatus(b.id, 'checked_in')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                >
                  Check-In
                </button>
              )}
              {b.status === 'checked_in' && (
                <button
                  type="button"
                  onClick={() => handleUpdateBookingStatus(b.id, 'checked_out')}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                >
                  Check-Out
                </button>
              )}
              <button
                type="button"
                onClick={() => openEditBookingModal(b)}
                className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                title="Edit reservasi"
              >
                <Icons.Edit size={15} />
              </button>
            </>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
              {b.status}
            </span>
          )}
        </div>
      </li>
    );
  };

  const scheduleCalendarContent = (
    <div className="space-y-4">
      <div
        ref={calContainerRef}
        onTouchStart={handleCalendarTouchStart}
        onTouchMove={handleCalendarTouchMove}
        onTouchEnd={handleCalendarTouchEnd}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3.5 space-y-3 touch-pan-y select-none overflow-hidden"
      >
        {isKostProperty && units.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCalendarUnitFilter('all')}
              className={`px-3 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap ${
                calendarUnitFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Semua kamar
            </button>
            {units.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setCalendarUnitFilter(u.id)}
                className={`px-3 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap ${
                  calendarUnitFilter === u.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {u.name}
              </button>
            ))}
          </div>
        )}

        <div className="overflow-hidden">
          <div
            style={{
              transform: `translate3d(calc(-33.333333% + ${calendarSwipeOffset}px), 0, 0)`,
              transition: isCalendarDragging
                ? 'none'
                : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }}
            className="flex w-[300%]"
          >
            {[prevCalendarMeta, calendarMeta, nextCalendarMeta].map((meta, idx) => (
              <MonthGridPanel
                key={`${meta.year}-${meta.month}-${idx}`}
                meta={meta}
                filteredCalendarBookings={filteredCalendarBookings}
                selectedCalendarDate={selectedCalendarDate}
                onSelectDate={(iso) =>
                  setSelectedCalendarDate((prev) => (prev === iso ? '' : iso))
                }
                canEditBookings={canEditBookings}
                onEditBooking={openEditBookingModal}
                onPrevMonth={() => commitMonthStep(-1)}
                onNextMonth={() => commitMonthStep(1)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="text-[15px] font-bold text-slate-800 capitalize truncate">
              Daftar Reservasi {calendarMeta.label}
            </h3>
            {selectedCalendarDate && (
              <button
                type="button"
                onClick={() => setSelectedCalendarDate('')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-bold shrink-0"
              >
                <span>Tgl {selectedCalendarDate.slice(-2)}</span>
                <Icons.X size={12} />
              </button>
            )}
          </div>
          <span className="text-[13px] text-slate-400 shrink-0">
            {displayedMonthBookings.length} data
          </span>
        </div>

        {displayedMonthBookings.length === 0 ? (
          <p className="text-[15px] text-slate-400 py-4 text-center">
            {selectedCalendarDate
              ? 'Tidak ada reservasi yang menyentuh tanggal ini.'
              : 'Belum ada reservasi pada bulan ini.'}
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 text-[15px]">
            {displayedMonthBookings.map(renderBookingRow)}
          </ul>
        )}
      </div>
    </div>
  );

  const recentLedgerCard = (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-2.5">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-bold text-slate-800">Riwayat Kas Terakhir</h2>
        <button
          type="button"
          onClick={() => handleSelectTab('history')}
          className="text-[13px] font-semibold text-amber-700 hover:underline"
        >
          Lihat semua →
        </button>
      </div>
      {visibleLedger.length === 0 ? (
        <p className="text-[15px] text-slate-400 py-4 text-center">Belum ada transaksi kas.</p>
      ) : (
        <ul className="divide-y divide-slate-100 text-[15px]">
          {visibleLedger.slice(0, 5).map((e) => {
            const isIncome = e.entry_type === 'rent_in' || e.entry_type === 'deposit_in';
            return (
              <li key={e.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 capitalize truncate">
                    {e.category || e.entry_type}
                  </div>
                  <div className="text-[13px] text-slate-500 truncate">
                    {formatDate(e.entry_date)} • Oleh {getMemberLabel(e.created_by)}
                    {e.notes ? ` • ${e.notes}` : ''}
                  </div>
                </div>
                <div
                  className={`font-bold tabular-nums shrink-0 ${
                    isIncome ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {isIncome ? '+' : '-'}
                  {displayMoney(e.amount)}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );

  const historyTabContent = (
    <div className="space-y-3.5">
      {!isStaff && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'income', label: 'Masuk' },
              { id: 'expense', label: 'Keluar' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-bold transition ${
                  historyFilter === f.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="text-[13px] text-slate-400">{filteredLedger.length} transaksi</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-2.5">
        {filteredLedger.length === 0 ? (
          <p className="text-[15px] text-slate-400 py-6 text-center">Belum ada transaksi.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-[15px]">
            {filteredLedger.map((e) => {
              const isIncome = e.entry_type === 'rent_in' || e.entry_type === 'deposit_in';
              const isCreator = e.created_by === session.user.id;
              const expired = isOlderThanOneMonth(e);
              const editedText = getEditedLabel(e);

              return (
                <li key={e.id} className="py-3.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 capitalize truncate">
                        {e.category || e.entry_type}
                      </div>
                      <div className="text-[13px] text-slate-500">
                        {formatDate(e.entry_date)}
                        {e.notes ? ` • ${e.notes}` : ''}
                      </div>
                    </div>
                    <div
                      className={`font-bold tabular-nums shrink-0 ${
                        isIncome ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {displayMoney(e.amount)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <div className="min-w-0 truncate">
                      <span>Dibuat oleh {getMemberLabel(e.created_by)}</span>
                      {editedText && <span className="text-amber-700"> • {editedText}</span>}
                    </div>

                    {isCreator && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditEntryModal(e)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                          title="Edit transaksi"
                        >
                          <Icons.Edit size={15} />
                        </button>
                        <button
                          type="button"
                          disabled={expired}
                          onClick={() => handleDeleteLedgerEntry(e)}
                          className="p-2 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          title={
                            expired
                              ? 'Tutup buku (> 1 bulan), tidak bisa dihapus'
                              : 'Hapus transaksi'
                          }
                        >
                          <Icons.Trash2 size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );

  const accountProfilePageContent = (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-slate-900">Profil & Email</h2>
          <p className="text-[13px] text-slate-500">
            Role: {isOwner ? 'OWNER' : isManager ? 'MANAGER' : isStaff ? 'STAFF' : 'ANGGOTA'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAccountPageOpen(false)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-700 hover:bg-slate-50 shrink-0"
        >
          <Icons.ChevronLeft size={16} />
          <span>Kembali</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            UUID Akun
          </div>
          <div className="text-[13px] font-mono text-slate-700 truncate mt-0.5">
            {session.user.id}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopyUuid}
          className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-[13px] font-bold shrink-0"
        >
          Salin
        </button>
      </div>

      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-2.5"
      >
        <div className="text-[15px] font-bold text-slate-800">Profil Pengguna</div>
        <input
          value={profileFullName}
          onChange={(e) => setProfileFullName(e.target.value)}
          placeholder="Nama lengkap"
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <input
          type="tel"
          value={profilePhone}
          onChange={(e) => setProfilePhone(e.target.value)}
          placeholder="No. telepon / WhatsApp"
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <button
          type="submit"
          disabled={savingProfile}
          className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-60"
        >
          {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
        </button>
      </form>

      <form
        onSubmit={handleUpdateEmail}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-2.5"
      >
        <div className="text-[15px] font-bold text-slate-800">Email Akun</div>
        <input
          type="email"
          required
          value={accountEmail}
          onChange={(e) => setAccountEmail(e.target.value)}
          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
        />
        <button
          type="submit"
          disabled={savingEmail}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-60"
        >
          {savingEmail ? 'Mengirim...' : 'Ganti Email'}
        </button>
      </form>
    </div>
  );

  const teamManageSectionContent = (
    <div className="space-y-3.5">
      {isOwner && (
        <form
          onSubmit={handleAddOrUpdateMember}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-slate-800">Undang / Atur Anggota Tim</h2>
            <button
              type="button"
              onClick={() => setManageMode(null)}
              className="text-[13px] font-semibold text-slate-500 hover:text-slate-800"
            >
              Tutup
            </button>
          </div>
          <input
            required
            value={memberUserId}
            onChange={(e) => setMemberUserId(e.target.value)}
            placeholder="UUID user_id (dari Supabase Auth)"
            className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[13px]"
          />
          <select
            value={memberRole}
            onChange={(e) => {
              const nextRole = e.target.value;
              setMemberRole(nextRole);
              if (nextRole === 'staff') {
                setMemberCanViewLedger(false);
                setMemberCanManageLedger(false);
                setMemberCanEditRates(false);
              } else if (nextRole === 'manager') {
                setMemberCanViewLedger(true);
                setMemberCanManageLedger(true);
                setMemberCanEditRates(false);
              }
            }}
            className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
          >
            <option value="staff">Staff (Operasional & Budget Pribadi)</option>
            <option value="manager">Manager (Koordinator)</option>
            <option value="owner">Owner (Akses Penuh)</option>
          </select>

          {memberRole !== 'owner' && (
            <div className="grid grid-cols-3 gap-2 text-[13px] text-slate-700">
              <label className="flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <input
                  type="checkbox"
                  checked={memberCanViewLedger}
                  onChange={(e) => setMemberCanViewLedger(e.target.checked)}
                />
                Lihat Kas
              </label>
              <label className="flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <input
                  type="checkbox"
                  checked={memberCanManageLedger}
                  onChange={(e) => setMemberCanManageLedger(e.target.checked)}
                />
                Kelola Kas
              </label>
              <label className="flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <input
                  type="checkbox"
                  checked={memberCanEditRates}
                  onChange={(e) => setMemberCanEditRates(e.target.checked)}
                />
                Ubah Tarif
              </label>
            </div>
          )}

          <button className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold">
            Simpan Anggota & Otorisasi
          </button>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-2.5">
        <h2 className="text-[15px] font-bold text-slate-800">
          Daftar Anggota ({propertyMembers.length})
        </h2>
        <ul className="divide-y divide-slate-100 text-[15px] space-y-2.5">
          {propertyMembers.map((m) => (
            <li key={m.id} className="pt-3 first:pt-0 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 truncate">
                    {getMemberLabel(m.user_id)}
                  </div>
                  <div className="text-xs text-slate-500 uppercase">
                    {m.role} • {m.is_active ? 'Aktif' : 'Nonaktif'}
                  </div>
                </div>
                {isOwner && m.user_id !== session.user.id && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleMemberField(m, { is_active: !m.is_active })}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                    >
                      {m.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(m)}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </div>

              {isOwner && m.role !== 'owner' && (
                <div className="flex flex-wrap gap-3 text-[13px] text-slate-600">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={Boolean(m.can_view_ledger)}
                      onChange={(e) =>
                        handleToggleMemberField(m, { can_view_ledger: e.target.checked })
                      }
                    />
                    Lihat Kas
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={Boolean(m.can_manage_ledger)}
                      onChange={(e) =>
                        handleToggleMemberField(m, { can_manage_ledger: e.target.checked })
                      }
                    />
                    Kelola Kas
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={Boolean(m.can_edit_rates)}
                      onChange={(e) =>
                        handleToggleMemberField(m, { can_edit_rates: e.target.checked })
                      }
                    />
                    Ubah Tarif
                  </label>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const quickModalTitle = isStaff
    ? 'Catat Pengeluaran Operasional'
    : quickModalMode === 'expense'
      ? 'Catat Pengeluaran Operasional'
      : quickModalMode === 'salary'
        ? 'Catat Gaji Staff'
        : quickModalMode === 'booking'
          ? isKostProperty
            ? 'Tambah Penghuni Kost'
            : 'Tambah Reservasi Vila'
          : 'Aksi Cepat';

  const isEditingBookingDatePickerOpen = datePickerOpen && datePickerTarget === 'edit';

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-slate-50 sm:bg-slate-200/70 sm:py-4 flex justify-center items-center font-sans text-slate-900">
      <div className="w-full sm:max-w-md h-full sm:h-[860px] sm:max-h-[92dvh] bg-slate-50 sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-slate-200/90 flex flex-col relative overflow-hidden">
        {/* Top Bar Tetap */}
        <header className="shrink-0 bg-white/95 backdrop-blur border-b border-slate-100 px-4 safe-top pb-3.5 z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600 shrink-0">
                <Icons.Building size={20} />
              </div>
              <div className="min-w-0">
                <h1 className="font-bold text-base text-slate-900 leading-tight truncate">
                  Catat Homestay
                </h1>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">
                    {isOwner ? 'OWNER' : isManager ? 'MANAGER' : isStaff ? 'STAFF' : 'TERHUBUNG'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                title="Muat ulang data"
                className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100 disabled:opacity-50"
              >
                <Icons.RefreshCw
                  size={18}
                  className={isRefreshing ? 'animate-spin text-amber-600' : ''}
                />
              </button>
              <button
                type="button"
                onClick={toggleHideAmounts}
                title={hideAmounts ? 'Tampilkan nominal' : 'Sembunyikan nominal'}
                className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100"
              >
                {hideAmounts ? <Icons.EyeOff size={18} /> : <Icons.Eye size={18} />}
              </button>

              <div ref={accountMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen((v) => !v);
                    setManageMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200"
                >
                  <Icons.User size={15} />
                  <span>Akun</span>
                  <Icons.ChevronDown size={14} />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-30 text-[14px]">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setManageMode(null);
                        setAccountPageOpen(true);
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 font-semibold text-slate-700"
                    >
                      Profil & Email
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        supabase.auth.signOut();
                      }}
                      className="w-full text-left px-4 py-2.5 border-t border-slate-100 text-rose-600 hover:bg-rose-50 font-semibold"
                    >
                      Keluar dari Akun
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0">
                UNIT:
              </span>
              {properties.map((p) => {
                const active = p.id === selectedPropertyId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setAccountPageOpen(false);
                      setSelectedPropertyId(p.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            {!isStaff && (
              <div ref={manageMenuRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setManageMenuOpen((v) => !v);
                    setAccountMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                >
                  <Icons.Edit size={13} />
                  <span>
                    {manageMode === 'units'
                      ? 'Kelola Unit'
                      : manageMode === 'team'
                        ? 'Kelola Tim'
                        : 'Kelola'}
                  </span>
                  <Icons.ChevronDown size={14} />
                </button>

                {manageMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-30 text-[15px]">
                    <button
                      type="button"
                      onClick={() => openManageMode('units')}
                      className={`w-full text-left px-4 py-2.5 hover:bg-slate-50 font-semibold ${
                        manageMode === 'units' ? 'text-amber-600' : 'text-slate-700'
                      }`}
                    >
                      Kelola Unit
                    </button>
                    <button
                      type="button"
                      onClick={() => openManageMode('team')}
                      className={`w-full text-left px-4 py-2.5 hover:bg-slate-50 font-semibold ${
                        manageMode === 'team' ? 'text-amber-600' : 'text-slate-700'
                      }`}
                    >
                      Kelola Tim
                    </button>
                    {manageMode && (
                      <button
                        type="button"
                        onClick={() => {
                          setManageMode(null);
                          setManageMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 border-t border-slate-100 text-slate-500 hover:bg-slate-50"
                      >
                        Tutup Pengelolaan
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Area Konten Scrollable + Pull-to-Refresh */}
        <main
          ref={mainScrollRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain pt-4 px-4 pb-6 space-y-4"
        >
          {(pullDistance > 0 || isRefreshing) && (
            <div
              style={{ height: isRefreshing ? 44 : Math.min(58, pullDistance) }}
              className="flex items-center justify-center gap-2 text-[13px] font-semibold text-slate-600 transition-all"
            >
              <Icons.RefreshCw
                size={16}
                className={isRefreshing ? 'animate-spin text-amber-600' : 'text-slate-500'}
              />
              <span>
                {isRefreshing
                  ? 'Memuat ulang data...'
                  : pullDistance >= 62
                    ? 'Lepas untuk refresh'
                    : 'Tarik ke bawah untuk refresh'}
              </span>
            </div>
          )}

          {toast && (
            <div
              className={`text-[13px] p-3.5 rounded-2xl border ${
                toast.tone === 'error'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {toast.message}
            </div>
          )}

          {loading && !isRefreshing && (
            <div className="text-xs text-slate-400 text-right">Menyinkronkan data...</div>
          )}

          {/* HALAMAN PROFIL & EMAIL (IN-PAGE) */}
          {accountPageOpen && accountProfilePageContent}

          {/* MODE KELOLA UNIT */}
          {!accountPageOpen && !isStaff && manageMode === 'units' && (
            <div className="space-y-4">
              <form
                onSubmit={handleCreateProperty}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Tambah Properti Baru
                  </h2>
                  {properties.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setManageMode(null)}
                      className="text-[13px] font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Tutup
                    </button>
                  )}
                </div>
                <div className="flex gap-2">
                  <input
                    value={propName}
                    onChange={(e) => setPropName(e.target.value)}
                    placeholder="Nama kost / vila"
                    className="flex-1 border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                  />
                  <select
                    value={propType}
                    onChange={(e) => setPropType(e.target.value)}
                    className="border border-slate-200 bg-slate-50 rounded-xl px-3 py-3 text-[15px]"
                  >
                    <option value="kost">Kost</option>
                    <option value="villa">Vila</option>
                  </select>
                </div>
                <button className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold">
                  Simpan Properti
                </button>
              </form>

              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
                <h2 className="text-[15px] font-bold text-slate-800">
                  Daftar Properti ({properties.length})
                </h2>
                <ul className="divide-y divide-slate-100 text-[15px]">
                  {properties.map((p) => {
                    const isEditing = editingPropId === p.id;
                    const isSelected = p.id === selectedPropertyId;
                    return (
                      <li key={p.id} className="py-3 space-y-2">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <input
                              value={editingPropName}
                              onChange={(e) => setEditingPropName(e.target.value)}
                              className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-[15px]"
                            />
                            <button
                              type="button"
                              onClick={() => handleSavePropertyName(p.id)}
                              className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-[13px] font-bold"
                            >
                              Simpan
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPropId(null)}
                              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 text-[13px]"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-bold text-slate-900 truncate flex items-center gap-2">
                                <span className="truncate">{p.name}</span>
                                {isSelected && (
                                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-900 text-white shrink-0">
                                    Aktif
                                  </span>
                                )}
                              </div>
                              <div className="text-[13px] text-slate-500">
                                {p.business_type === 'kost'
                                  ? 'Kost · Per Kamar'
                                  : 'Vila · Full Unit'}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {!isSelected && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedPropertyId(p.id)}
                                  className="text-[13px] font-semibold text-amber-700 hover:text-amber-800 hover:underline px-1"
                                >
                                  Aktifkan
                                </button>
                              )}
                              {canEditProperty && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingPropId(p.id);
                                    setEditingPropName(p.name);
                                  }}
                                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                                  title="Ubah nama properti"
                                >
                                  <Icons.Edit size={15} />
                                </button>
                              )}
                              {isOwner && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProperty(p)}
                                  className="p-2 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100"
                                  title="Hapus properti"
                                >
                                  <Icons.Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {currentProperty && isKostProperty && (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-bold text-slate-800">
                      Kelola Kamar Kost ({units.length})
                    </h2>
                    {!canEditUnits && (
                      <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full">
                        Baca saja
                      </span>
                    )}
                  </div>

                  {canEditUnits && (
                    <form onSubmit={handleAddRoom} className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          required
                          value={newUnitName}
                          onChange={(e) => setNewUnitName(e.target.value)}
                          placeholder="Nama kamar (mis. Kamar 02)"
                          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                        />
                        <input
                          type="number"
                          min="0"
                          value={newUnitRate}
                          onChange={(e) => setNewUnitRate(e.target.value)}
                          placeholder="Tarif / bulan"
                          className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                        />
                      </div>
                      <input
                        type="number"
                        min="1"
                        max="28"
                        value={newUnitBillingDay}
                        onChange={(e) => setNewUnitBillingDay(e.target.value)}
                        placeholder="Tanggal jatuh tempo (1-28)"
                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                      />
                      <button className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl py-3 text-[15px] font-bold">
                        + Tambah Kamar
                      </button>
                    </form>
                  )}

                  {units.length === 0 ? (
                    <p className="text-[15px] text-slate-400">Belum ada kamar terdaftar.</p>
                  ) : (
                    <ul className="divide-y divide-slate-100 text-[15px]">
                      {units.map((u) => {
                        const isEditing = editingUnitId === u.id;
                        return (
                          <li key={u.id} className="py-2.5 space-y-2">
                            {isEditing ? (
                              <div className="space-y-2">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  <input
                                    value={editUnitName}
                                    onChange={(e) => setEditUnitName(e.target.value)}
                                    className="border border-slate-300 rounded-xl px-3 py-2 text-[15px]"
                                  />
                                  <input
                                    type="number"
                                    min="0"
                                    value={editUnitRate}
                                    onChange={(e) => setEditUnitRate(e.target.value)}
                                    className="border border-slate-300 rounded-xl px-3 py-2 text-[15px]"
                                  />
                                </div>
                                <input
                                  type="number"
                                  min="1"
                                  max="28"
                                  value={editUnitBillingDay}
                                  onChange={(e) => setEditUnitBillingDay(e.target.value)}
                                  placeholder="Jatuh tempo (1-28)"
                                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-[15px]"
                                />
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveRoom(u.id)}
                                    className="px-3.5 py-2 rounded-lg bg-slate-900 text-white text-[13px] font-bold"
                                  >
                                    Simpan
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingUnitId(null)}
                                    className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-600 text-[13px]"
                                  >
                                    Batal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between gap-2">
                                <div>
                                  <div className="font-bold text-slate-900">{u.name}</div>
                                  <div className="text-[13px] text-slate-500">
                                    {formatRupiah(u.base_rate)}/bln
                                    {u.billing_day ? ` • Jatuh tempo tgl ${u.billing_day}` : ''}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {canEditUnits && (
                                    <button
                                      type="button"
                                      onClick={() => startEditRoom(u)}
                                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                                      title="Edit kamar"
                                    >
                                      <Icons.Edit size={15} />
                                    </button>
                                  )}
                                  {isOwner && (
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteRoom(u)}
                                      className="p-2 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100"
                                      title="Hapus kamar"
                                    >
                                      <Icons.Trash2 size={15} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}

          {/* MODE KELOLA TIM */}
          {!accountPageOpen && !isStaff && manageMode === 'team' && teamManageSectionContent}

          {!accountPageOpen && !currentProperty && !manageMode && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 text-[15px] text-slate-500 text-center">
              Belum ada properti aktif. Tekan <b>Kelola → Kelola Unit</b> di atas.
            </div>
          )}

          {/* WORKSPACE STAFF */}
          {!accountPageOpen && currentProperty && isStaff && !manageMode && (
            <>
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-3">
                    <div>
                      <div className="text-[13px] text-slate-400">
                        Kas Total ({currentProperty.name})
                      </div>
                      <div className="text-3xl font-extrabold tracking-tight mt-1">
                        {displayMoney(staffBudgetSummary.cumulativeCash)}
                      </div>
                      <div className="text-[13px] text-slate-400 mt-1.5">
                        Total top-up: {displayMoney(staffBudgetSummary.totalAllocated)} •{' '}
                        <span className="text-amber-400">
                          Bulan ini: {displayMoney(staffBudgetSummary.monthlySpent)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {staffBudgetSummary.level === 'over' && (
                    <div className="text-[13px] bg-rose-50 text-rose-700 border border-rose-200 p-3.5 rounded-2xl">
                      Peringatan: kas total minus (
                      {formatRupiah(Math.abs(staffBudgetSummary.cumulativeCash))}). Anda tetap
                      bisa mencatat pengeluaran.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
                      <div className="text-[13px] text-slate-500">
                        Pengeluaran Tahun {staffBudgetSummary.currentYear}
                      </div>
                      <div className="text-lg font-extrabold text-slate-900 mt-1">
                        {displayMoney(staffBudgetSummary.yearlySpent)}
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
                      <div className="text-[13px] text-slate-500">
                        Seluruh Pengeluaran Dikelola
                      </div>
                      <div className="text-lg font-extrabold text-slate-900 mt-1">
                        {displayMoney(staffBudgetSummary.totalSpent)}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {staffBudgetSummary.expenseCount} transaksi
                      </div>
                    </div>
                  </div>

                  {recentLedgerCard}
                </div>
              )}

              {activeTab === 'budget' && (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-bold text-slate-800">Riwayat Top-Up Saya</h2>
                    <span className="text-[13px] text-slate-400">
                      {ownStaffBudgets.length} batch
                    </span>
                  </div>
                  {ownStaffBudgets.length === 0 ? (
                    <p className="text-[15px] text-slate-400 py-6 text-center">
                      Belum ada top-up petty cash.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100 text-[15px]">
                      {ownStaffBudgets.map((b) => (
                        <li key={b.id} className="py-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-900 truncate">
                              {b.notes || 'Top-Up Petty Cash'}
                            </div>
                            <div className="text-[13px] text-slate-500">
                              {formatDate(b.period_start)} • {b.status}
                            </div>
                          </div>
                          <div className="font-bold text-emerald-600 shrink-0">
                            +{displayMoney(b.allocated_amount)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {activeTab === 'history' && historyTabContent}
              {activeTab === 'schedule' && scheduleCalendarContent}
            </>
          )}

          {/* WORKSPACE OWNER / MANAGER */}
          {!accountPageOpen && currentProperty && !isStaff && !manageMode && (
            <>
              {activeTab === 'overview' && (
                <>
                  <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-3.5">
                    <div>
                      <div className="text-[13px] text-slate-400">
                        Saldo Bersih ({currentProperty.name})
                      </div>
                      <div className="text-3xl font-extrabold tracking-tight mt-1">
                        {displayMoney(ledgerSummary.net)}
                      </div>
                      <div className="text-[13px] text-slate-400 mt-1.5">
                        Mode:{' '}
                        <span className="text-amber-400 font-medium">
                          {isKostProperty ? 'Kost · Per Kamar' : 'Vila · Full Unit'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-slate-800 flex items-center justify-between text-[13px]">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400">
                          Pemasukan
                        </div>
                        <div className="text-[15px] font-bold text-emerald-400 mt-0.5">
                          ↗ {displayMoney(ledgerSummary.income)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs uppercase tracking-wider text-slate-400">
                          Pengeluaran
                        </div>
                        <div className="text-[15px] font-bold text-rose-400 mt-0.5">
                          ↘ {displayMoney(ledgerSummary.expense)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3.5">
                      <div className="text-xs text-slate-500">
                        {isKostProperty ? 'Total Kamar' : 'Tipe Unit'}
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-1 truncate">
                        {isKostProperty ? `${units.length} kamar` : 'Full Unit'}
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3.5">
                      <div className="text-xs text-slate-500">Sedang Menginap</div>
                      <div className="text-xl font-extrabold text-emerald-600 mt-1">
                        {bookingSummary.checkedIn}{' '}
                        <span className="text-xs font-normal text-slate-500">tamu</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3.5">
                      <div className="text-xs text-slate-500">Akan Datang</div>
                      <div className="text-xl font-extrabold text-amber-600 mt-1">
                        {bookingSummary.upcoming}{' '}
                        <span className="text-xs font-normal text-slate-500">tamu</span>
                      </div>
                    </div>
                  </div>

                  {recentLedgerCard}
                </>
              )}

              {activeTab === 'history' && historyTabContent}
              {activeTab === 'schedule' && scheduleCalendarContent}

              {activeTab === 'budget' &&
                (canManageBudget ? (
                  <div className="space-y-4">
                    {/* 1. Hero Ringkasan Kas Tim */}
                    <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[12px] uppercase tracking-wider text-slate-400">
                            Saldo Kas di Anggota
                          </div>
                          <div className="text-3xl font-extrabold tracking-tight mt-1">
                            {displayMoney(staffTopUpSummary.grandCashOnHand)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowTopUpForm((prev) => !prev)}
                          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[13px] font-extrabold shrink-0 transition"
                        >
                          {showTopUpForm ? 'Tutup' : '+ Top-Up'}
                        </button>
                      </div>
                      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[13px] text-slate-300">
                        <span>Total Top-Up: {displayMoney(staffTopUpSummary.grandTotal)}</span>
                        <span>Terpakai: {displayMoney(staffTopUpSummary.grandSpent)}</span>
                      </div>
                    </div>

                    {/* Form Top-Up (Collapsible) */}
                    {showTopUpForm && (
                      <form
                        onSubmit={handleTopUp}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-[15px] font-bold text-slate-900">Top-Up Petty Cash</h3>
                          <button
                            type="button"
                            onClick={() => setShowTopUpForm(false)}
                            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                          >
                            <Icons.X size={16} />
                          </button>
                        </div>
                        {payableTeamMembers.length > 0 ? (
                          <select
                            value={topUpStaffId}
                            onChange={(e) => setTopUpStaffId(e.target.value)}
                            className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                          >
                            {payableTeamMembers.map((m) => (
                              <option key={m.user_id} value={m.user_id}>
                                {getMemberLabel(m.user_id)} ({m.role})
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            value={topUpStaffId}
                            onChange={(e) => setTopUpStaffId(e.target.value)}
                            placeholder="UUID user_id penerima"
                            className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[13px]"
                          />
                        )}
                        <input
                          type="number"
                          min="1"
                          required
                          value={topUpAmount}
                          onChange={(e) => setTopUpAmount(e.target.value)}
                          placeholder="Nominal top-up (Rp)"
                          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                        />
                        <input
                          value={topUpNotes}
                          onChange={(e) => setTopUpNotes(e.target.value)}
                          placeholder="Catatan (opsional)"
                          className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                        />
                        <label className="flex items-center gap-2 text-[13px] text-slate-600">
                          <input
                            type="checkbox"
                            checked={ignoreCarryover}
                            onChange={(e) => setIgnoreCarryover(e.target.checked)}
                            className="w-4 h-4 rounded"
                          />
                          Abaikan potongan minus sebelumnya
                        </label>
                        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 text-[15px] font-bold">
                          Kirim Top-Up
                        </button>
                      </form>
                    )}

                    {/* 2. Posisi Saldo Kas Masing-Masing Anggota */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between px-0.5">
                        <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-500">
                          Posisi Kas Anggota
                        </h2>
                        <span className="text-xs text-slate-400">
                          {pettyCashRecipientCards.length} orang
                        </span>
                      </div>

                      {pettyCashRecipientCards.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 text-[14px] text-slate-400 text-center">
                          Belum ada anggota dengan petty cash.
                        </div>
                      ) : (
                        pettyCashRecipientCards.map((row) => {
                          const label = getMemberLabel(row.userId);
                          const initial = label.trim().charAt(0).toUpperCase() || '?';
                          const ratio =
                            row.totalAllocated > 0
                              ? Math.min(100, Math.round((row.totalSpent / row.totalAllocated) * 100))
                              : 0;
                          const isMinus = row.cumulativeCashOnHand < 0;

                          return (
                            <div
                              key={row.userId}
                              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-800 font-extrabold text-sm flex items-center justify-center shrink-0">
                                    {initial}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-slate-900 truncate">
                                        {label}
                                      </span>
                                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                                        {row.role}
                                      </span>
                                    </div>
                                    <div className="text-xs text-slate-500 mt-0.5">
                                      Terpakai {displayMoney(row.totalSpent)} dari{' '}
                                      {displayMoney(row.totalAllocated)}
                                    </div>
                                  </div>
                                </div>

                                <div className="text-right shrink-0">
                                  <div
                                    className={`text-sm font-extrabold tabular-nums ${
                                      isMinus ? 'text-rose-600' : 'text-emerald-600'
                                    }`}
                                  >
                                    {displayMoney(row.cumulativeCashOnHand)}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => openTopUpForMember(row.userId)}
                                    className="mt-1 px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold"
                                  >
                                    Top-Up
                                  </button>
                                </div>
                              </div>

                              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  style={{ width: `${ratio}%` }}
                                  className={`h-full rounded-full transition-all ${
                                    isMinus ? 'bg-rose-500' : 'bg-amber-500'
                                  }`}
                                />
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* 3. Riwayat Top-Up */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-[15px] font-bold text-slate-900">Riwayat Top-Up</h2>
                        <span className="text-xs text-slate-400">
                          {filteredTopUpHistory.length} transaksi
                        </span>
                      </div>

                      {pettyCashRecipientCards.length > 1 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                          <button
                            type="button"
                            onClick={() => setTopUpHistoryFilter('all')}
                            className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                              topUpHistoryFilter === 'all'
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            Semua
                          </button>
                          {pettyCashRecipientCards.map((r) => (
                            <button
                              key={r.userId}
                              type="button"
                              onClick={() => setTopUpHistoryFilter(r.userId)}
                              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                                topUpHistoryFilter === r.userId
                                  ? 'bg-slate-900 text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {getMemberLabel(r.userId)}
                            </button>
                          ))}
                        </div>
                      )}

                      {filteredTopUpHistory.length === 0 ? (
                        <p className="text-[14px] text-slate-400 py-4 text-center">
                          Belum ada riwayat top-up.
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-100 text-[14px] max-h-72 overflow-y-auto">
                          {filteredTopUpHistory.map((b) => (
                            <li
                              key={b.id}
                              className="py-3 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-slate-900 truncate">
                                  {getMemberLabel(b.user_id)}
                                </div>
                                <div className="text-xs text-slate-500 truncate mt-0.5">
                                  {formatDate(b.period_start)}
                                  {b.notes ? ` • ${b.notes}` : ''}
                                </div>
                              </div>
                              <div className="font-bold text-emerald-600 tabular-nums shrink-0">
                                +{displayMoney(b.allocated_amount)}
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-4 text-[15px] text-slate-500">
                    Akun Anda tidak memiliki izin mengelola budget staff.
                  </div>
                ))}
            </>
          )}
        </main>

        {/* Bottom Nav Tetap */}
        {currentProperty && (
          <nav className="shrink-0 bg-white/95 backdrop-blur border-t border-slate-100 px-2 pt-2 safe-bottom z-20">
            <div className="grid grid-cols-5 items-center">
              <button
                type="button"
                onClick={() => handleSelectTab('overview')}
                className={`flex flex-col items-center gap-1 py-1 text-xs font-bold ${
                  activeTab === 'overview' && !manageMode && !accountPageOpen
                    ? 'text-amber-600'
                    : 'text-slate-400'
                }`}
              >
                <Icons.Home size={20} />
                <span>Beranda</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('history')}
                className={`flex flex-col items-center gap-1 py-1 text-xs font-bold ${
                  activeTab === 'history' && !manageMode && !accountPageOpen
                    ? 'text-amber-600'
                    : 'text-slate-400'
                }`}
              >
                <Icons.Receipt size={20} />
                <span>Riwayat</span>
              </button>
              <div className="flex justify-center -mt-6">
                <button
                  type="button"
                  onClick={openQuickActionModal}
                  title={isStaff ? 'Catat Pengeluaran' : 'Aksi Cepat'}
                  className="w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg flex items-center justify-center border-4 border-slate-50 active:scale-95 transition-transform shrink-0"
                >
                  <Icons.Plus size={24} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleSelectTab('budget')}
                className={`flex flex-col items-center gap-1 py-1 text-xs font-bold ${
                  activeTab === 'budget' && !manageMode && !accountPageOpen
                    ? 'text-amber-600'
                    : 'text-slate-400'
                }`}
              >
                <Icons.Wallet size={20} />
                <span>Budget</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('schedule')}
                className={`flex flex-col items-center gap-1 py-1 text-xs font-bold ${
                  activeTab === 'schedule' && !manageMode && !accountPageOpen
                    ? 'text-amber-600'
                    : 'text-slate-400'
                }`}
              >
                <Icons.Calendar size={20} />
                <span>Jadwal</span>
              </button>
            </div>
          </nav>
        )}

        <AirbnbDateRangePicker
          open={datePickerOpen}
          onClose={() => setDatePickerOpen(false)}
          checkIn={datePickerTarget === 'edit' ? editCheckIn : checkIn}
          checkOut={datePickerTarget === 'edit' ? editCheckOut : checkOut}
          isKost={isKostProperty}
          baseRate={Number(selectedBookingUnit?.base_rate || 0)}
          bookedRanges={bookedRangesForPicker}
          onSave={(nextIn, nextOut) => {
            if (datePickerTarget === 'edit') {
              setEditCheckIn(nextIn);
              setEditCheckOut(nextOut);
            } else {
              setCheckIn(nextIn);
              setCheckOut(nextOut);
              if (!isKostProperty && !totalAmount && selectedBookingUnit?.base_rate > 0) {
                const nights = diffNights(nextIn, nextOut);
                if (nights > 0) {
                  setTotalAmount(String(nights * Number(selectedBookingUnit.base_rate)));
                }
              }
            }
          }}
        />

        {/* Modal Edit Reservasi */}
        {editingBooking && canEditBookings && !isEditingBookingDatePickerOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
            <form
              onSubmit={handleSaveEditedBooking}
              className="w-full sm:max-w-md bg-white rounded-3xl p-5 safe-bottom shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Edit Jadwal Reservasi</h3>
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="p-2 rounded-full bg-slate-100 text-slate-600"
                >
                  <Icons.X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  required
                  value={editGuestName}
                  onChange={(e) => setEditGuestName(e.target.value)}
                  placeholder="Nama tamu / penghuni"
                  className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                />
                <input
                  value={editGuestPhone}
                  onChange={(e) => setEditGuestPhone(e.target.value)}
                  placeholder="No. HP / WA"
                  className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setDatePickerTarget('edit');
                  setDatePickerOpen(true);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-3 text-left transition flex items-center justify-between"
              >
                <div className="text-[15px] font-semibold text-slate-800">
                  {editCheckIn && editCheckOut
                    ? `${formatDate(editCheckIn)} – ${formatDate(editCheckOut)}`
                    : 'Pilih rentang tanggal'}
                </div>
                <Icons.Calendar size={18} className="text-slate-500" />
              </button>
              <select
                value={editBookingStatus}
                onChange={(e) => setEditBookingStatus(e.target.value)}
                className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
              >
                <option value="confirmed">confirmed</option>
                <option value="checked_in">checked_in</option>
                <option value="checked_out">checked_out</option>
                <option value="cancelled">cancelled</option>
              </select>
              <button
                type="submit"
                disabled={savingBooking}
                className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-60"
              >
                {savingBooking ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </form>
          </div>
        )}

        {/* Modal Edit Transaksi */}
        {editingEntry && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
            <form
              onSubmit={handleSaveEditedEntry}
              className="w-full sm:max-w-md bg-white rounded-3xl p-5 safe-bottom shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Edit Transaksi</h3>
                <button
                  type="button"
                  onClick={() => setEditingEntry(null)}
                  className="p-2 rounded-full bg-slate-100 text-slate-600"
                >
                  <Icons.X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="number"
                  required
                  min="1"
                  value={editEntryAmount}
                  onChange={(e) => setEditEntryAmount(e.target.value)}
                  className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                />
                <input
                  type="date"
                  required
                  value={editEntryDate}
                  onChange={(e) => setEditEntryDate(e.target.value)}
                  className="border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
                />
              </div>
              <input
                value={editEntryCategory}
                onChange={(e) => setEditEntryCategory(e.target.value)}
                placeholder="Kategori"
                className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
              />
              <input
                value={editEntryNotes}
                onChange={(e) => setEditEntryNotes(e.target.value)}
                placeholder="Catatan"
                className="w-full border border-slate-200 bg-slate-50 rounded-xl px-3.5 py-3 text-[15px]"
              />
              <button
                type="submit"
                disabled={savingEntry}
                className="w-full bg-slate-900 text-white rounded-xl py-3 text-[15px] font-bold disabled:opacity-60"
              >
                {savingEntry ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </form>
          </div>
        )}

        {/* Modal Quick Action Sheet */}
        {showQuickModal && currentProperty && (
          <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
            <div className="w-full sm:max-w-md bg-white rounded-3xl p-5 safe-bottom shadow-2xl space-y-3.5 max-h-[90dvh] overflow-y-auto">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {!isStaff && quickModalMode !== 'menu' && (
                    <button
                      type="button"
                      onClick={() => setQuickModalMode('menu')}
                      className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                      title="Kembali ke menu"
                    >
                      <Icons.ChevronLeft size={18} />
                    </button>
                  )}
                  <h3 className="text-base font-bold text-slate-900 truncate">{quickModalTitle}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQuickModal(false)}
                  className="p-2 rounded-full bg-slate-100 text-slate-600 shrink-0"
                >
                  <Icons.X size={18} />
                </button>
              </div>

              {isStaff ? (
                staffExpenseFormContent
              ) : quickModalMode === 'menu' ? (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setQuickModalMode('expense')}
                    className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-200 text-left transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Icons.Receipt size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-slate-900">
                        Catat Pengeluaran Operasional
                      </div>
                      <div className="text-[13px] text-slate-500">
                        Laundry, listrik, snack, air, cleaning, dll.
                      </div>
                    </div>
                  </button>

                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => setQuickModalMode('salary')}
                      className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-left transition"
                    >
                      <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                        <Icons.Users size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[15px] font-bold text-slate-900">Catat Gaji Staff</div>
                        <div className="text-[13px] text-slate-500">
                          Khusus owner • masuk ke kas pengeluaran
                        </div>
                      </div>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setQuickModalMode('booking')}
                    className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                      <Icons.Calendar size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-slate-900">
                        {isKostProperty ? 'Tambah Penghuni Kost' : 'Tambah Reservasi Vila'}
                      </div>
                      <div className="text-[13px] text-slate-500">
                        Pintasan ke form pemesanan unit
                      </div>
                    </div>
                  </button>
                </div>
              ) : quickModalMode === 'expense' ? (
                operationalExpenseFormContent
              ) : quickModalMode === 'salary' && isOwner ? (
                salaryFormContent
              ) : (
                bookingFormContent
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}