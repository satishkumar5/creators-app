
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard, CalendarDays, MessageCircle, BarChart3,
    Wallet, Settings, Bell, ChevronRight, Clock,
    Video, Mic, Check, X, MoreHorizontal, Plus, ArrowLeft, ArrowRight
} from "lucide-react";

const initialRequests = [
    {
        id: 1, name: "Priya Sharma", username: "@priya.wellness",
        type: "Video", duration: "30 min", price: "₹1,500",
        date: "Thu, Oct 8 · 4:00 – 4:30 PM",
        note: "Excited to chat about my wellness routine — first time booking!",
        initials: "P", color: "#fce8e8", status: "First-time booking"
    },
    {
        id: 2, name: "Rohan Mehta", username: "@rohan.lifts",
        type: "Voice", duration: "15 min", price: "₹800",
        date: "Fri, Oct 9 · 11:00 – 11:15 AM",
        note: "Quick fitness Q&A, following up on your last reel.",
        initials: "R", color: "#e8efff", status: "Booked 2 calls before"
    }
];

function getProfileDetails(profile = {}) {
    const firstName = profile.firstName || "Aanya";
    const lastName = profile.lastName || "Kapoor";
    const username = profile.username || "aanya";
    const fullName = `${firstName} ${lastName}`.trim();
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

    return { firstName, lastName, username, fullName, initials };
}

function Sidebar({ active, profile = {} }) {
    const navigate = useNavigate();
    const details = getProfileDetails(profile);

    const items = [
        { name: "Home", icon: LayoutDashboard, path: "/dashboard" },
        { name: "Bookings", icon: CalendarDays, path: "/bookings" },
        { name: "Messages", icon: MessageCircle, path: "/bookings" },
        { name: "Analytics", icon: BarChart3, path: "/bookings" }
    ];

    return (
        <aside className="dash-sidebar">
            <div className="dash-brand">creators<span>.app</span></div>

            <div className="website-label">YOUR WEBSITE</div>

            <div className="website-profile">
                <div className="profile-avatar">{details.initials}</div>
                <div>
                    <strong>creators.app/{details.username}</strong>
                    <small>View your website ↗</small>
                </div>
            </div>

            <div className="sidebar-label">OVERVIEW</div>

            {items.map(item => (
                <button
                    key={item.name}
                    className={`sidebar-link ${active === item.name ? "selected" : ""}`}
                    onClick={() => navigate(item.path, { state: profile })}
                >
                    <item.icon size={18} /> {item.name}
                </button>
            ))}

            <div className="sidebar-label">MAIN</div>
            <button className="sidebar-link"><BarChart3 size={18} /> Brands & Work</button>
            <button className="sidebar-link"><MessageCircle size={18} /> DM Automation</button>
            <button className="sidebar-link"><CalendarDays size={18} /> Scheduling Posts</button>

            <div className="sidebar-label">MORE</div>
            <button className="sidebar-link"><Wallet size={18} /> Wallet & Earnings</button>
            <button className="sidebar-link"><Settings size={18} /> Settings</button>

            <div className="sidebar-bottom">
                <div className="profile-avatar">{details.initials}</div>
                <div>
                    <strong>{details.fullName}</strong>
                    <small>Creator account</small>
                </div>
            </div>
        </aside>
    );
}

function DashboardHeader({ title, subtitle, profile = {} }) {
    const navigate = useNavigate();
    const details = getProfileDetails(profile);

    return (
        <header className="dash-header">
            <div>
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>

            <div className="dash-header-actions">
                <button
                    className="manage-btn"
                    onClick={() => navigate("/availability", { state: profile })}
                >
                    Manage availability & Pricing
                </button>

                <button className="icon-btn"><Bell size={19} /></button>
                <div className="profile-avatar small-avatar">{details.initials}</div>
            </div>
        </header>
    );
}


export function BookingsPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const profile = location.state || {};

    const [requests, setRequests] = useState(initialRequests);
    const [upcomingCalls, setUpcomingCalls] = useState([
        {
            id: "call-1",
            name: "Kabir Singh",
            initials: "K",
            color: "#e8efff",
            date: "Today · 4:00 PM",
            type: "Video",
            duration: "30 min",
            price: "₹1,500",
            status: "Confirmed",
        },
        {
            id: "call-2",
            name: "Meera Joshi",
            initials: "M",
            color: "#fce8e8",
            date: "Tomorrow · 11:00 AM",
            type: "Voice",
            duration: "15 min",
            price: "₹750",
            status: "Confirmed",
        },
    ]);

    const [tab, setTab] = useState("Fans");
    const [notice, setNotice] = useState("");
    const [selected, setSelected] = useState(null);
    const [showAllCalls, setShowAllCalls] = useState(false);

    // Upcoming call management
    const [activeCall, setActiveCall] = useState(null);
    const [reminderMessage, setReminderMessage] = useState("");
    const [callNotice, setCallNotice] = useState("");
    const [lateGuest, setLateGuest] = useState(false);

    function showNotification(message) {
        setNotice(message);
        setTimeout(() => setNotice(""), 3500);
    }

    function decide(id, action) {
        const request = requests.find((item) => item.id === id);

        if (!request) return;

        setRequests((old) => old.filter((item) => item.id !== id));
        setSelected(null);

        if (action === "accept") {
            setUpcomingCalls((old) => [
                ...old,
                {
                    ...request,
                    status: "Confirmed",
                },
            ]);

            showNotification(`${request.name}'s request accepted.`);
        } else {
            showNotification(`${request.name}'s request declined.`);
        }
    }

    // Send a simulated call reminder
    function sendReminder(call) {
        setReminderMessage(`Reminder sent for ${call.name}'s call.`);
        setCallNotice("");
    }

    // Cancel one upcoming call
    function cancelCall(id) {
        setUpcomingCalls((current) =>
            current.filter((call) => call.id !== id)
        );

        setCallNotice("The upcoming call has been cancelled.");
        setActiveCall(null);
        setReminderMessage("");
    }

    // Cancel all upcoming calls
    function cancelAllCalls() {
        setUpcomingCalls([]);
        setCallNotice("All upcoming calls have been cancelled.");
        setActiveCall(null);
        setReminderMessage("");
    }

    // Open simulated call interface
    function joinCall(call) {
        setActiveCall(call);
        setLateGuest(false);
        setCallNotice("");
        setReminderMessage("");
    }

    // Simulate a late guest
    function markGuestLate() {
        setLateGuest(true);
        setCallNotice("The guest has not joined yet.");
    }

    // End and complete the active call
    function endCall() {
        if (activeCall) {
            setUpcomingCalls((current) =>
                current.filter((call) => call.id !== activeCall.id)
            );
        }

        setActiveCall(null);
        setLateGuest(false);
        setCallNotice("Call completed successfully.");
    }

    const displayedCalls = showAllCalls
        ? upcomingCalls
        : upcomingCalls.slice(0, 2);

    return (
        <div className="dashboard-layout">
            <Sidebar active="Bookings" profile={profile} />

            <main className="dash-main">
                <DashboardHeader
                    title="Bookings"
                    subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
                    profile={profile}
                />

                <section className="stats-grid">
                    {[
                        ["Total live streams", "1,000", "+12 from last week"],
                        ["Total video calls", "1,000", "+12 from last week"],
                        ["Total audio calls", "1,000", "+12 from last week"],
                        ["Total bookings", "1,000", "+12 from last week"],
                    ].map(([label, value, change]) => (
                        <div className="stat-card" key={label}>
                            <span>{label}</span>
                            <strong>{value}</strong>
                            <small>{change}</small>
                        </div>
                    ))}
                </section>

                <div className="booking-content-grid">
                    <section className="requests-section">
                        <div className="section-heading">
                            <div>
                                <h2>
                                    Needs your response{" "}
                                    <span className="count-badge">{requests.length}</span>
                                </h2>
                                <p>
                                    Unanswered requests expire after 48h, or 2h before the call
                                </p>
                            </div>

                            <button className="more-btn">
                                <MoreHorizontal />
                            </button>
                        </div>

                        <div className="request-tabs">
                            <button
                                className={tab === "Fans" ? "active" : ""}
                                onClick={() => setTab("Fans")}
                            >
                                Fans
                            </button>

                            <button
                                className={tab === "Brands" ? "active" : ""}
                                onClick={() => setTab("Brands")}
                            >
                                Brands
                            </button>
                        </div>

                        {tab === "Fans" &&
                            requests.map((request) => (
                                <article className="request-card" key={request.id}>
                                    <div className="request-top">
                                        <div className="request-person">
                                            <div
                                                className="person-avatar"
                                                style={{ background: request.color }}
                                            >
                                                {request.initials}
                                            </div>

                                            <div>
                                                <strong>{request.name}</strong>
                                                <small>
                                                    {request.username} · {request.status}
                                                </small>
                                            </div>
                                        </div>

                                        <div className="request-price">{request.price}</div>
                                    </div>

                                    <div className="request-meta">
                                        <span>
                                            {request.type === "Video" ? (
                                                <Video size={15} />
                                            ) : (
                                                <Mic size={15} />
                                            )}
                                            {request.type} · {request.duration}
                                        </span>

                                        <span>
                                            <Clock size={15} />
                                            {request.date}
                                        </span>
                                    </div>

                                    <div className="request-note">
                                        “{request.note}”
                                    </div>

                                    <div className="request-footer">
                                        <button
                                            className="details-btn"
                                            onClick={() => setSelected(request)}
                                        >
                                            View details
                                        </button>

                                        <span className="respond-time">
                                            Respond in {request.id === 1 ? "22h" : "40h"}
                                        </span>

                                        <button
                                            className="decline-btn"
                                            onClick={() => decide(request.id, "decline")}
                                        >
                                            Decline
                                        </button>

                                        <button
                                            className="accept-btn"
                                            onClick={() => decide(request.id, "accept")}
                                        >
                                            Accept
                                        </button>
                                    </div>
                                </article>
                            ))}

                        {tab === "Brands" && (
                            <div className="empty-state">
                                No pending brand requests right now.
                            </div>
                        )}

                        {requests.length === 0 && tab === "Fans" && (
                            <div className="empty-state">
                                <Check size={25} />
                                You're all caught up! No pending requests.
                            </div>
                        )}

                        <section className="upcoming-section">
                            <div className="section-heading">
                                <h2>
                                    Upcoming calls{" "}
                                    <span className="count-badge">{upcomingCalls.length}</span>
                                </h2>

                                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    {upcomingCalls.length > 0 && (
                                        <button
                                            className="decline-btn"
                                            onClick={cancelAllCalls}
                                            style={{ fontSize: "12px" }}
                                        >
                                            Cancel all
                                        </button>
                                    )}

                                    <button
                                        className="details-btn"
                                        onClick={() => setShowAllCalls((old) => !old)}
                                    >
                                        {showAllCalls ? "Show less" : "View all"}
                                        <ChevronRight size={15} />
                                    </button>
                                </div>
                            </div>

                            {upcomingCalls.length === 0 && (
                                <div className="empty-state">
                                    No upcoming calls scheduled.
                                </div>
                            )}

                            {displayedCalls.map((call) => (
                                <div className="upcoming-card" key={call.id}>
                                    <div
                                        className="person-avatar"
                                        style={{ background: call.color || "#e8efff" }}
                                    >
                                        {call.initials || call.name.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="upcoming-info">
                                        <strong>{call.name}</strong>
                                        <small>
                                            {call.date} · {call.type} · {call.duration}
                                        </small>
                                        <small style={{ color: "#16a085", fontWeight: 600 }}>
                                            {call.status || "Confirmed"}
                                        </small>
                                    </div>

                                    <div style={{
                                        display: "flex",
                                        gap: "8px",
                                        flexWrap: "wrap",
                                        justifyContent: "flex-end"
                                    }}>
                                        <button
                                            className="details-btn"
                                            onClick={() => sendReminder(call)}
                                        >
                                            Remind
                                        </button>

                                        <button
                                            className="accept-btn"
                                            onClick={() => joinCall(call)}
                                        >
                                            Join
                                        </button>

                                        <button
                                            className="decline-btn"
                                            onClick={() => cancelCall(call.id)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </section>
                    </section>

                    <aside className="right-dashboard">
                        <div className="next-call-card">
                            {upcomingCalls.length > 0 ? (
                                <>
                                    {(() => {
                                        const nextCall = upcomingCalls[0];

                                        return (
                                            <>
                                                <div className="next-call-heading">
                                                    Next call <span>Upcoming</span>
                                                </div>

                                                <div className="next-person">
                                                    <div
                                                        className="person-avatar"
                                                        style={{ background: nextCall.color || "#e8efff" }}
                                                    >
                                                        {nextCall.initials || nextCall.name.charAt(0)}
                                                    </div>

                                                    <div>
                                                        <strong>{nextCall.name}</strong>
                                                        <small>{nextCall.date}</small>
                                                    </div>
                                                </div>

                                                <div className="next-call-meta">
                                                    {nextCall.type === "Video" ? (
                                                        <Video size={16} />
                                                    ) : (
                                                        <Mic size={16} />
                                                    )}
                                                    {nextCall.type} call · {nextCall.duration}
                                                </div>

                                                <strong className="next-price">{nextCall.price}</strong>

                                                <div className="call-open">Call details</div>

                                                <p>You can join this call from your dashboard.</p>

                                                <button
                                                    className="join-call-btn"
                                                    onClick={() => joinCall(nextCall)}
                                                >
                                                    Join call
                                                </button>

                                                <button
                                                    className="details-btn"
                                                    style={{ marginTop: "12px" }}
                                                    onClick={() => sendReminder(nextCall)}
                                                >
                                                    Send reminder
                                                </button>
                                            </>
                                        );
                                    })()}
                                </>
                            ) : (
                                <div className="empty-state">
                                    <h3>No upcoming calls</h3>
                                    <p>Your next confirmed booking will appear here.</p>
                                </div>
                            )}
                        </div>

                        <div className="insight-card">
                            <h3>Your AI agent spoke with 2</h3>
                            <p>brands — Zomato and Lenskart</p>

                            <button className="details-btn">
                                View all <ArrowRight size={15} />
                            </button>
                        </div>

                        <div className="insight-card">
                            <h3>Fully booked this week</h3>
                            <p>Keep your availability up to date.</p>

                            <button
                                className="details-btn"
                                onClick={() =>
                                    navigate("/availability", { state: profile })
                                }
                            >
                                Manage availability <ArrowRight size={15} />
                            </button>
                        </div>
                    </aside>
                </div>

                {notice && (
                    <div className="toast-message">
                        <Check size={17} />
                        {notice}
                    </div>
                )}

                {callNotice && (
                    <div className="toast-message">
                        <Check size={17} />
                        {callNotice}
                    </div>
                )}

                {reminderMessage && (
                    <div className="toast-message">
                        <Bell size={17} />
                        {reminderMessage}
                    </div>
                )}

                {activeCall && (
                    <div
                        onClick={() => setActiveCall(null)}
                        style={{
                            position: "fixed",
                            inset: 0,
                            background: "rgba(15, 23, 42, 0.65)",
                            zIndex: 2000,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "20px"
                        }}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-label="Active call"
                            onClick={(event) => event.stopPropagation()}
                            style={{
                                background: "#fff",
                                borderRadius: "18px",
                                padding: "32px",
                                width: "min(480px, 100%)",
                                textAlign: "center",
                                boxSizing: "border-box"
                            }}
                        >
                            <div style={{
                                display: "flex",
                                justifyContent: "flex-end"
                            }}>
                                <button
                                    className="modal-close"
                                    onClick={() => setActiveCall(null)}
                                >
                                    <X />
                                </button>
                            </div>

                            <div
                                className="person-avatar"
                                style={{
                                    background: activeCall.color || "#e8efff",
                                    width: "85px",
                                    height: "85px",
                                    margin: "15px auto",
                                    fontSize: "30px"
                                }}
                            >
                                {activeCall.initials || activeCall.name.charAt(0)}
                            </div>

                            <h2>{activeCall.name}</h2>

                            <p>{activeCall.type} call · {activeCall.duration}</p>

                            <span style={{
                                display: "inline-block",
                                padding: "8px 14px",
                                borderRadius: "20px",
                                background: lateGuest ? "#fff0e8" : "#e8f8ef",
                                color: lateGuest ? "#c45b20" : "#16834b",
                                fontWeight: 600,
                                fontSize: "13px"
                            }}>
                                {lateGuest ? "Guest is late" : "Call is live (Demo)"}
                            </span>

                            <p style={{ marginTop: "20px", color: "#777" }}>
                                {lateGuest
                                    ? "The guest has not joined the session yet."
                                    : "This is a simulated call interface. Actual video and audio are not connected."}
                            </p>

                            <div style={{
                                display: "flex",
                                gap: "10px",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                marginTop: "25px"
                            }}>
                                {!lateGuest && (
                                    <button
                                        className="details-btn"
                                        onClick={markGuestLate}
                                    >
                                        Simulate late guest
                                    </button>
                                )}

                                <button
                                    className="decline-btn"
                                    onClick={endCall}
                                >
                                    End call
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {selected && (
                    <div
                        onClick={() => setSelected(null)}
                        style={{
                            position: "fixed",
                            inset: 0,
                            background: "rgba(15, 23, 42, 0.45)",
                            zIndex: 1000,
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <aside
                            role="dialog"
                            aria-modal="true"
                            aria-label="Booking request details"
                            onClick={(event) => event.stopPropagation()}
                            style={{
                                width: "min(440px, 100%)",
                                height: "100%",
                                background: "#fff",
                                padding: "32px",
                                boxSizing: "border-box",
                                overflowY: "auto",
                                boxShadow: "-8px 0 30px rgba(0,0,0,0.12)",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: "32px",
                                }}
                            >
                                <h2 style={{ margin: 0 }}>Booking details</h2>

                                <button
                                    className="modal-close"
                                    onClick={() => setSelected(null)}
                                    aria-label="Close booking details"
                                >
                                    <X />
                                </button>
                            </div>

                            <div
                                className="person-avatar"
                                style={{
                                    background: selected.color || "#e8efff",
                                    width: "64px",
                                    height: "64px",
                                    marginBottom: "16px",
                                }}
                            >
                                {selected.initials ||
                                    selected.name.charAt(0).toUpperCase()}
                            </div>

                            <h3>{selected.name}</h3>
                            <p>{selected.username}</p>

                            <hr style={{ margin: "24px 0", borderColor: "#eee" }} />

                            <h4>Session information</h4>
                            <p>
                                <strong>Date:</strong> {selected.date}
                            </p>
                            <p>
                                <strong>Session:</strong> {selected.type}
                            </p>
                            <p>
                                <strong>Duration:</strong> {selected.duration}
                            </p>
                            <p>
                                <strong>Price:</strong> {selected.price}
                            </p>

                            <hr style={{ margin: "24px 0", borderColor: "#eee" }} />

                            <h4>Message from fan</h4>

                            <blockquote>
                                “{selected.note}”
                            </blockquote>

                            <div
                                className="modal-actions"
                                style={{ marginTop: "32px" }}
                            >
                                <button
                                    className="decline-btn"
                                    onClick={() => decide(selected.id, "decline")}
                                >
                                    Decline
                                </button>

                                <button
                                    className="accept-btn"
                                    onClick={() => decide(selected.id, "accept")}
                                >
                                    Accept request
                                </button>
                            </div>
                        </aside>
                    </div>
                )}
            </main>
        </div>
    );
}


export function AvailabilityPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const profile = location.state || {};

    const [tab, setTab] = useState("Availability");
    const [saved, setSaved] = useState(false);

    const [slots, setSlots] = useState([
        ["Monday", "10:00 AM – 1:00 PM", "3:00 PM – 6:00 PM"],
        ["Tuesday", "10:00 AM – 1:00 PM", "2:00 PM – 6:00 PM"],
        ["Wednesday", "10:00 AM – 2:00 PM", ""],
        ["Thursday", "11:00 AM – 1:00 PM", ""],
        ["Friday", "10:00 AM – 4:00 PM", ""],
        ["Saturday", "11:00 AM – 2:00 PM", ""],
        ["Sunday", "Unavailable", ""],
    ]);

    const [unavailable, setUnavailable] = useState([
        "Oct 15–18 · Travelling",
    ]);

    const [newUnavailableDate, setNewUnavailableDate] = useState("");

    const [breakTime, setBreakTime] = useState("15 min");
    const [noticeTime, setNoticeTime] = useState("24 hours");

    const [prices, setPrices] = useState([
        { label: "Video call · 30 min", value: "1500" },
        { label: "Voice call · 15 min", value: "800" },
        { label: "Video call · 60 min", value: "2500" },
        { label: "Live stream", value: "500" },
    ]);

    function markUnsaved() {
        setSaved(false);
    }

    function updateSlot(index, slotIndex, value) {
        setSlots((old) =>
            old.map((slot, i) =>
                i === index
                    ? slot.map((item, j) =>
                        j === slotIndex ? value : item
                    )
                    : slot
            )
        );
        markUnsaved();
    }

    function addSlot(index) {
        setSlots((old) =>
            old.map((slot, i) =>
                i === index
                    ? [
                        slot[0],
                        slot[1] === "Unavailable" ? "10:00 AM – 1:00 PM" : slot[1],
                        slot[2] || "3:00 PM – 6:00 PM",
                    ]
                    : slot
            )
        );
        markUnsaved();
    }

    function removeSlot(index, slotIndex) {
        setSlots((old) =>
            old.map((slot, i) => {
                if (i !== index) return slot;

                const next = [...slot];
                next[slotIndex] = "";

                if (!next[1] && !next[2]) {
                    next[1] = "Unavailable";
                }

                return next;
            })
        );
        markUnsaved();
    }

    function toggleDay(index) {
        setSlots((old) =>
            old.map((slot, i) => {
                if (i !== index) return slot;

                if (slot[1] === "Unavailable") {
                    return [slot[0], "10:00 AM – 1:00 PM", ""];
                }

                return [slot[0], "Unavailable", ""];
            })
        );
        markUnsaved();
    }

    function copyMonday(index) {
        setSlots((old) =>
            old.map((slot, i) =>
                i === index
                    ? [slot[0], old[0][1], old[0][2]]
                    : slot
            )
        );
        markUnsaved();
    }

    function addUnavailableDate() {
        if (!newUnavailableDate) return;

        const formattedDate = new Date(
            `${newUnavailableDate}T12:00:00`
        ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

        const entry = `${formattedDate} · Unavailable`;

        if (unavailable.includes(entry)) return;

        setUnavailable((old) => [...old, entry]);
        setNewUnavailableDate("");
        markUnsaved();
    }

    function updatePrice(index, value) {
        setPrices((old) =>
            old.map((item, i) =>
                i === index ? { ...item, value } : item
            )
        );
        markUnsaved();
    }

    function saveChanges() {
        setSaved(true);
    }

    return (
        <div className="dashboard-layout">
            <Sidebar active="Bookings" profile={profile} />

            <main className="dash-main">
                <DashboardHeader
                    title="Availability & pricing"
                    subtitle="Set when people can book you, and what your calls cost."
                    profile={profile}
                />

                <div className="availability-tabs">
                    <button
                        className={tab === "Availability" ? "active" : ""}
                        onClick={() => {
                            setTab("Availability");
                            setSaved(false);
                        }}
                    >
                        Availability
                    </button>

                    <button
                        className={tab === "Pricing" ? "active" : ""}
                        onClick={() => {
                            setTab("Pricing");
                            setSaved(false);
                        }}
                    >
                        Pricing
                    </button>
                </div>

                {tab === "Availability" ? (
                    <div className="availability-grid">
                        <section className="availability-panel">
                            <h2>Weekly hours</h2>

                            <p>
                                Set when you're free. Fans and brands book from
                                these hours — you approve every request.
                            </p>

                            <div className="week-list">
                                {slots.map((slot, index) => (
                                    <div
                                        className="week-row"
                                        key={slot[0]}
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "85px minmax(0, 1fr)",
                                            gap: "12px",
                                            padding: "16px 0",
                                            borderBottom: "1px solid #eee",
                                        }}
                                    >
                                        <strong>{slot[0]}</strong>

                                        <div
                                            style={{
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: "10px",
                                            }}
                                        >
                                            {slot[1] === "Unavailable" ? (
                                                <span className="muted-slot">
                                                    Unavailable
                                                </span>
                                            ) : (
                                                <>
                                                    {[1, 2].map((slotIndex) => {
                                                        const value = slot[slotIndex];

                                                        if (!value) return null;

                                                        return (
                                                            <div
                                                                key={slotIndex}
                                                                style={{
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    gap: "8px",
                                                                    flexWrap: "wrap",
                                                                }}
                                                            >
                                                                <input
                                                                    type="text"
                                                                    value={value}
                                                                    aria-label={`${slot[0]} time slot ${slotIndex}`}
                                                                    onChange={(e) =>
                                                                        updateSlot(
                                                                            index,
                                                                            slotIndex,
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    style={{
                                                                        width: "190px",
                                                                        maxWidth: "100%",
                                                                        padding: "9px",
                                                                        border: "1px solid #ddd",
                                                                        borderRadius: "8px",
                                                                        fontSize: "13px",
                                                                    }}
                                                                />

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        removeSlot(index, slotIndex)
                                                                    }
                                                                    title="Remove time slot"
                                                                    aria-label={`Remove ${slot[0]} time slot`}
                                                                    style={{
                                                                        border: "none",
                                                                        background: "transparent",
                                                                        cursor: "pointer",
                                                                        color: "#888",
                                                                    }}
                                                                >
                                                                    <X size={15} />
                                                                </button>
                                                            </div>
                                                        );
                                                    })}
                                                </>
                                            )}

                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: "12px",
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                {slot[1] === "Unavailable" ? (
                                                    <button
                                                        className="add-slot-btn"
                                                        onClick={() => toggleDay(index)}
                                                    >
                                                        <Plus size={15} /> Add hours
                                                    </button>
                                                ) : (
                                                    <>
                                                        {!slot[2] && (
                                                            <button
                                                                className="add-slot-btn"
                                                                onClick={() => addSlot(index)}
                                                            >
                                                                <Plus size={15} /> Add time slot
                                                            </button>
                                                        )}

                                                        <button
                                                            className="copy-slot-btn"
                                                            onClick={() => copyMonday(index)}
                                                        >
                                                            Copy Monday
                                                        </button>

                                                        <button
                                                            className="copy-slot-btn"
                                                            onClick={() => toggleDay(index)}
                                                        >
                                                            Mark unavailable
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <aside className="availability-panel">
                            <h2>Unavailable days</h2>

                            <p>No one can book you on these days.</p>

                            {unavailable.map((day) => (
                                <div className="unavailable-row" key={day}>
                                    {day}

                                    <button
                                        onClick={() => {
                                            setUnavailable((old) =>
                                                old.filter((item) => item !== day)
                                            );
                                            markUnsaved();
                                        }}
                                        aria-label={`Remove ${day}`}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "10px",
                                    marginTop: "16px",
                                }}
                            >
                                <label htmlFor="unavailable-date">
                                    Add an unavailable date
                                </label>

                                <input
                                    id="unavailable-date"
                                    type="date"
                                    value={newUnavailableDate}
                                    onChange={(e) =>
                                        setNewUnavailableDate(e.target.value)
                                    }
                                    style={{
                                        padding: "10px",
                                        border: "1px solid #ddd",
                                        borderRadius: "8px",
                                    }}
                                />

                                <button
                                    className="add-unavailable"
                                    onClick={addUnavailableDate}
                                    disabled={!newUnavailableDate}
                                >
                                    + Add unavailable day
                                </button>
                            </div>

                            <div className="rules-card">
                                <h3>Booking rules</h3>

                                <p>
                                    Recommended settings — most creators keep these.
                                </p>

                                <label htmlFor="break-time">
                                    Break between calls
                                </label>

                                <select
                                    id="break-time"
                                    value={breakTime}
                                    onChange={(e) => {
                                        setBreakTime(e.target.value);
                                        markUnsaved();
                                    }}
                                >
                                    <option>0 min</option>
                                    <option>15 min</option>
                                    <option>30 min</option>
                                </select>

                                <label htmlFor="notice-time">
                                    Notice before a booking
                                </label>

                                <select
                                    id="notice-time"
                                    value={noticeTime}
                                    onChange={(e) => {
                                        setNoticeTime(e.target.value);
                                        markUnsaved();
                                    }}
                                >
                                    <option>1 hour</option>
                                    <option>12 hours</option>
                                    <option>24 hours</option>
                                    <option>48 hours</option>
                                </select>
                            </div>
                        </aside>
                    </div>
                ) : (
                    <section className="availability-panel pricing-panel">
                        <h2>Your call pricing</h2>

                        <p>
                            Set the price fans pay when booking time with you.
                        </p>

                        {prices.map((item, index) => (
                            <div className="price-row" key={item.label}>
                                <label>{item.label}</label>

                                <div>
                                    <span>₹</span>

                                    <input
                                        type="number"
                                        min="0"
                                        value={item.value}
                                        onChange={(e) =>
                                            updatePrice(index, e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="availability-footer">
                    <span>
                        {saved
                            ? "Your changes have been saved."
                            : "Changes not saved yet"}
                    </span>

                    <button
                        className="primary-btn"
                        onClick={saveChanges}
                    >
                        Save {tab === "Availability" ? "availability" : "pricing"}
                    </button>
                </div>

                <button
                    className="back-to-bookings"
                    onClick={() =>
                        navigate("/bookings", { state: profile })
                    }
                >
                    <ArrowLeft size={16} /> Back to bookings
                </button>
            </main>
        </div>
    );
}
