import { Navigate, Route, Routes, Link, useLocation } from "react-router-dom";
import { useAuth, homeFor } from "./lib/auth.jsx";
import { useI18n } from "./lib/i18n.jsx";
import Layout from "./components/Layout.jsx";
import { Spinner, Logo } from "./components/ui.jsx";
import Landing from "./pages/Landing.jsx";
import { Login, Register } from "./pages/Auth.jsx";
import Track from "./pages/Track.jsx";
import BookingDetail from "./pages/BookingDetail.jsx";
import Notifications from "./pages/Notifications.jsx";
import CustomerHome from "./pages/customer/Dashboard.jsx";
import NewBooking from "./pages/customer/NewBooking.jsx";
import Wallet from "./pages/customer/Wallet.jsx";
import OpenJobs from "./pages/provider/OpenJobs.jsx";
import MyJobs from "./pages/provider/MyJobs.jsx";
import Application from "./pages/provider/Application.jsx";
import AdminOverview from "./pages/admin/Overview.jsx";
import AdminApplications from "./pages/admin/Applications.jsx";
import AdminBookings from "./pages/admin/Bookings.jsx";
import AdminUsers from "./pages/admin/Users.jsx";
import AdminTransactions from "./pages/admin/Transactions.jsx";

// Only lets the listed roles in; everyone else is sent to the sign-in page or their own home.
function Guard({ roles, children }) {
  const { user, ready } = useAuth();
  if (!ready) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homeFor(user.role)} replace />;
  return children;
}

// Standalone pages (no top bar) ease in when the route changes.
const Page = ({ children }) => <div className="page-enter">{children}</div>;

// Thin bar that sweeps across the top on every navigation.
function RouteBar() {
  const { pathname } = useLocation();
  return <div key={pathname} className="route-bar" aria-hidden="true" />;
}

function NotFound() {
  const { t } = useI18n();
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <Logo />
        <h1 className="mt-8 text-5xl font-semibold">404</h1>
        <p className="mt-2 text-ink-500">{t("page_notfound")}</p>
        <Link to="/" className="btn-primary mt-6">{t("go_home")}</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
    <RouteBar />
    <Routes>
      <Route path="/" element={<Page><Landing /></Page>} />
      <Route path="/login" element={<Page><Login /></Page>} />
      <Route path="/register" element={<Page><Register /></Page>} />
      <Route path="/track" element={<Page><Track /></Page>} />
      <Route path="/track/:token" element={<Page><Track /></Page>} />

      <Route element={<Guard><Layout /></Guard>}>
        <Route path="/booking/:id" element={<BookingDetail />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>

      <Route element={<Guard roles={["Customer"]}><Layout /></Guard>}>
        <Route path="/app" element={<CustomerHome />} />
        <Route path="/app/new" element={<NewBooking />} />
        <Route path="/app/wallet" element={<Wallet />} />
      </Route>

      <Route element={<Guard roles={["Provider"]}><Layout /></Guard>}>
        <Route path="/provider" element={<OpenJobs />} />
        <Route path="/provider/jobs" element={<MyJobs />} />
        <Route path="/provider/application" element={<Application />} />
      </Route>

      <Route element={<Guard roles={["Admin"]}><Layout /></Guard>}>
        <Route path="/admin" element={<AdminOverview />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/transactions" element={<AdminTransactions />} />
      </Route>

      <Route path="*" element={<Page><NotFound /></Page>} />
    </Routes>
    </>
  );
}
