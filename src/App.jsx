import React, { lazy, Suspense, useState, useEffect, useLayoutEffect } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import store from './store/store.js';
import { fetchLeads, setFirestoreCustomLeads, fetchRevealedLeads } from './store/leadsSlice.js';
import { fetchSavedLists, setFirestoreSavedLists } from './store/savedListsSlice.js';
import { syncFirebaseSession, refreshCurrentUserProfile, logoutUser, setAccountDeactivated } from './store/authSlice.js';
import {
  auth,
  onAuthStateChanged,
  subscribeUserFirestoreData
} from './firebase.js';
import { syncGoogleAuthWithBackendApi, persistAuthSession } from './services/api.js';

import Navbar from './components/Navbar.jsx';
import { canOpenAdminDashboard } from './data/access.js';
import MyTasksPage from './components/pages/MyTasksPage.jsx';
import FilterSidebar from './components/FilterSidebar.jsx';
import AnalyticsBar from './components/AnalyticsBar.jsx';
import LeadsTable from './components/LeadsTable.jsx';
import LeadDetailDrawer from './components/LeadDetailDrawer.jsx';
import AuthModal from './components/AuthModal.jsx';
import SavedListsModal from './components/SavedListsModal.jsx';
import AddLeadModal from './components/AddLeadModal.jsx';
import ExportModal from './components/ExportModal.jsx';
import SqlArchitectureView from './components/SqlArchitectureView.jsx';
import LandingPage from './components/LandingPage.jsx';
import LoginPage from './components/pages/LoginPage.jsx';
import PlanUpgradeModal from './components/PlanUpgradeModal.jsx';
import SuperadminPanel from './components/SuperadminPanel.jsx';
import ProfileModal from './components/ProfileModal.jsx';
import ProfileSettingsPage from './components/ProfileSettingsPage.jsx';
import CustomLeadsPage from './components/CustomLeadsPage.jsx';
import SavedListsPage from './components/SavedListsPage.jsx';
import SignOutModal from './components/SignOutModal.jsx';
import TargetListModeBanner from './components/TargetListModeBanner.jsx';
import GlobalToast from './components/GlobalToast.jsx';
import AccountDeactivatedScreen from './components/AccountDeactivatedScreen.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

function WorkspaceContent({ activeView, setActiveView, onToggleLanding }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const filters = useSelector((state) => state.filters);
  const [focusedSavedListId, setFocusedSavedListId] = useState(null);
  const canOpenDashboard = canOpenAdminDashboard(user);

  useLayoutEffect(() => {
    const publishedTag = document.querySelector('meta[name="robots"]');
    const tag = publishedTag ?? document.createElement('meta');
    const previous = tag.getAttribute('content');
    tag.name = 'robots';
    tag.content = 'noindex, nofollow';
    if (!publishedTag) document.head.appendChild(tag);
    return () => {
      if (!publishedTag) tag.remove();
      else if (previous === null) tag.removeAttribute('content');
      else tag.setAttribute('content', previous);
    };
  }, []);

  // If non-superadmin tries to access superadmin view, fallback to finder
  useEffect(() => {
    if (activeView === 'superadmin' && !canOpenDashboard) {
      setActiveView('finder');
    }
  }, [activeView, canOpenDashboard, setActiveView]);

  // Fetch B2B leads whenever any filter, sort, or pagination state changes in Redux
  useEffect(() => {
    const request = dispatch(fetchLeads(filters));
    return () => request.abort();
  }, [
    dispatch,
    filters.searchQuery,
    filters.industries,
    filters.employeeRanges,
    filters.revenueRanges,
    filters.countries,
    filters.seniorities,
    filters.departments,
    filters.verificationStatuses,
    filters.fundingStages,
    filters.techStack,
    filters.minIntentScore,
    filters.hasVerifiedEmail,
    filters.hasDirectPhone,
    filters.onlyCustom,
    filters.onlyRevealed,
    filters.savedListLeadIds,
    filters.sortBy,
    filters.sortOrder,
    filters.page,
    filters.pageSize
  ]);

  // Initial load of saved lists & real-time user profile sync
  useEffect(() => {
    dispatch(fetchSavedLists());
    if (user?.id) {
      dispatch(refreshCurrentUserProfile());
      dispatch(fetchRevealedLeads());
    }

    // Keep active user's credit balance and plan status synchronized in real time from database
    const profileInterval = setInterval(() => {
      if (user?.id) {
        dispatch(refreshCurrentUserProfile());
      }
    }, 5000);

    return () => clearInterval(profileInterval);
  }, [dispatch, user?.id]);

  // Listen to Firebase Auth state & attach Firestore real-time listeners when authenticated
  useEffect(() => {
    let unsubscribeFirestore = () => {};

    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      unsubscribeFirestore();
      if (fbUser) {
        try {
          const synced = await syncGoogleAuthWithBackendApi({
            idToken: await fbUser.getIdToken(),
            rememberMe: true
          });
          const mergedUser = { ...synced.user, uid: fbUser.uid };
          persistAuthSession({
            user: mergedUser,
            token: synced.token,
            rememberMe: true
          });
          dispatch(syncFirebaseSession({ user: mergedUser, token: synced.token }));
        } catch (err) {
          console.warn('Backend JWT sync warning:', err);
        }

        unsubscribeFirestore = subscribeUserFirestoreData(
          fbUser.uid,
          (customLeads) => {
            dispatch(setFirestoreCustomLeads(customLeads));
          },
          (savedLists) => {
            dispatch(setFirestoreSavedLists(savedLists));
          }
        );
      } else {
        dispatch(setFirestoreCustomLeads([]));
        dispatch(setFirestoreSavedLists([]));
      }
    });

    return () => {
      unsubscribeAuth();
      unsubscribeFirestore();
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors overflow-x-hidden w-full max-w-full">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        onToggleLanding={onToggleLanding}
      />

      <TargetListModeBanner
        activeView={activeView}
        setActiveView={setActiveView}
        onReturnToList={(id) => setFocusedSavedListId(id)}
      />

      {activeView === 'schema' ? (
        <main className="flex-1">
          <SqlArchitectureView onBack={() => setActiveView('finder')} />
        </main>
      ) : activeView === 'profile' ? (
        <main className="flex-1">
          <ProfileSettingsPage onBack={() => setActiveView('finder')} />
        </main>
      ) : activeView === 'lists' ? (
        <main className="flex-1 flex flex-col min-w-0">
          <SavedListsPage
            setActiveView={setActiveView}
            initialSelectedListId={focusedSavedListId}
          />
        </main>
      ) : activeView === 'custom' ? (
        <main className="flex-1 flex flex-col min-w-0">
          <CustomLeadsPage />
        </main>
      ) : activeView === 'tasks' ? (
        <main className="flex-1"><MyTasksPage key={user.id} /></main>
      ) : activeView === 'superadmin' ? (
        canOpenDashboard ? (
          <main className="flex-1">
            <SuperadminPanel key={user.id} onBack={() => setActiveView('finder')} />
          </main>
        ) : (
          <div className="flex-1 flex min-w-0">
            <FilterSidebar />
            <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-900">
              <AnalyticsBar />
              <LeadsTable />
            </main>
          </div>
        )
      ) : (
        <div className="flex-1 flex min-w-0">
          <FilterSidebar />
          <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-900">
            <AnalyticsBar />
            <LeadsTable />
          </main>
        </div>
      )}

      {/* Slide-over Dossier & Interactive Modals */}
      <LeadDetailDrawer />
      <AuthModal />
      <SavedListsModal
        setActiveView={setActiveView}
        onSelectFullPageList={(id) => setFocusedSavedListId(id)}
      />
      <AddLeadModal />
      <ExportModal />
      <PlanUpgradeModal />
      <ProfileModal onOpenFullProfile={() => setActiveView('profile')} />
      <SignOutModal />
    </div>
  );
}

const VALID_VIEWS = ['finder', 'lists', 'custom', 'superadmin', 'profile', 'schema', 'tasks'];

function detectIsMobileApp() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.__LEADSARROW_NATIVE_APP__ === true) return true;
    if (typeof window.ReactNativeWebView !== 'undefined') return true;
    const ua = navigator.userAgent || '';
    if (ua.includes('LeadsArrowAndroidApp')) return true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('app') === 'android' || params.get('platform') === 'apk') {
      sessionStorage.setItem('leadsarrow_native_app', '1');
      return true;
    }
    if (sessionStorage.getItem('leadsarrow_native_app') === '1') return true;
  } catch (e) {}
  return false;
}

function getInitialActiveView() {
  // 1. Try URL hash first (e.g. #custom, #lists, #superadmin, #finder)
  try {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
      if (VALID_VIEWS.includes(hash)) {
        return hash;
      }
    }
  } catch (e) {}

  // 2. Try localStorage persistence
  try {
    if (typeof window !== 'undefined') {
      const savedView = localStorage.getItem('leadsarrow_active_nav_view');
      if (savedView && VALID_VIEWS.includes(savedView)) {
        return savedView;
      }
    }
  } catch (e) {}

  return 'finder';
}

function MainApp() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const isSignedIn = Boolean(user);
  const [isMobileApp] = useState(detectIsMobileApp);
  const [showLandingForLoggedIn, setShowLandingForLoggedIn] = useState(false);

  // Disable pinch-to-zoom and double-tap zoom ONLY inside the native Android .apk app (keep browser zoom normal)
  useEffect(() => {
    if (!isMobileApp || typeof document === 'undefined') return;

    let viewportMeta = document.querySelector('meta[name="viewport"]');
    if (!viewportMeta) {
      viewportMeta = document.createElement('meta');
      viewportMeta.setAttribute('name', 'viewport');
      document.head.appendChild(viewportMeta);
    }
    viewportMeta.setAttribute(
      'content',
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no'
    );

    document.documentElement.style.touchAction = 'pan-x pan-y';
    document.body.style.touchAction = 'pan-x pan-y';

    const preventMultiTouchZoom = (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    };
    const preventGestureZoom = (e) => {
      e.preventDefault();
    };

    document.addEventListener('touchstart', preventMultiTouchZoom, { passive: false });
    document.addEventListener('touchmove', preventMultiTouchZoom, { passive: false });
    document.addEventListener('gesturestart', preventGestureZoom, { passive: false });
    document.addEventListener('gesturechange', preventGestureZoom, { passive: false });

    return () => {
      document.removeEventListener('touchstart', preventMultiTouchZoom);
      document.removeEventListener('touchmove', preventMultiTouchZoom);
      document.removeEventListener('gesturestart', preventGestureZoom);
      document.removeEventListener('gesturechange', preventGestureZoom);
    };
  }, [isMobileApp]);

  // Instantly catch deactivation broadcast from API layer and block dashboard
  useEffect(() => {
    const handleDeactivated = () => {
      dispatch(setAccountDeactivated(true));
    };
    window.addEventListener('leadsarrow_account_deactivated', handleDeactivated);
    return () => window.removeEventListener('leadsarrow_account_deactivated', handleDeactivated);
  }, [dispatch]);

  // Persist current active navbar view across browser refreshes via both localStorage and URL hash
  const [activeView, setActiveView] = useState(getInitialActiveView);

  const handleSetActiveView = (viewKey) => {
    if (!VALID_VIEWS.includes(viewKey)) return;
    setActiveView(viewKey);
    try {
      localStorage.setItem('leadsarrow_active_nav_view', viewKey);
      if (window.location.hash !== `#${viewKey}`) {
        window.history.replaceState(null, '', `#${viewKey}`);
      }
    } catch (e) {}
  };

  // Synchronize hash with activeView and listen to hashchange / popstate
  useEffect(() => {
    if (!isSignedIn) return;
    const onHashChange = () => {
      try {
        const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
        if (VALID_VIEWS.includes(hash)) {
          setActiveView(hash);
          localStorage.setItem('leadsarrow_active_nav_view', hash);
        }
      } catch (e) {}
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);

    // Initial sync of hash if empty
    try {
      localStorage.setItem('leadsarrow_active_nav_view', activeView);
      if (!window.location.hash || window.location.hash === '#') {
        window.history.replaceState(null, '', `#${activeView}`);
      }
    } catch (e) {}

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, [activeView, isSignedIn]);

  const handleOpenProfileDirectly = () => {
    handleSetActiveView('profile');
    setShowLandingForLoggedIn(false);
  };

  // Automatically redirect directly to the dashboard whenever someone logs in
  useEffect(() => {
    if (user) {
      setShowLandingForLoggedIn(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [user?.id, user?.email]);

  // Unauthenticated routing:
  // - Inside the Android .apk mobile app ONLY: show dedicated LoginPage (no Landing Page)
  // - In web browsers (desktop or mobile screen): ALWAYS show LandingPage + AuthModal (no standalone LoginPage)
  if (!user) {
    if (isMobileApp) {
      return (
        <div className="min-h-screen w-full max-w-full overflow-x-hidden">
          <GlobalToast />
          <LoginPage />
        </div>
      );
    }

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-hidden">
        <GlobalToast />
        <LandingPage />
        <AuthModal />
      </div>
    );
  }

  // Landing page browsing is only available in web browsers (never inside the Android .apk)
  if (!isMobileApp && showLandingForLoggedIn) {
    return (
      <div className="relative min-h-screen w-full max-w-full overflow-x-hidden">
        <GlobalToast />
        <LandingPage
          onReturnDashboard={() => setShowLandingForLoggedIn(false)}
          onOpenProfile={handleOpenProfileDirectly}
        />
        <AuthModal />
        <PlanUpgradeModal />
        <ProfileModal onOpenFullProfile={handleOpenProfileDirectly} />
        <SignOutModal />
      </div>
    );
  }

  // If account is deactivated, block dashboard access and show clear notice with support/contact options
  if (user?.isDeactivated) {
    return (
      <div className="min-h-screen">
        <GlobalToast />
        <AccountDeactivatedScreen
          user={user}
          onSignOut={() => dispatch(logoutUser())}
          onRefresh={() => dispatch(refreshCurrentUserProfile())}
          onGoToLanding={isMobileApp ? undefined : () => setShowLandingForLoggedIn(true)}
        />
      </div>
    );
  }

  return (
    <>
      <GlobalToast />
      <WorkspaceContent
        activeView={activeView}
        setActiveView={handleSetActiveView}
        onToggleLanding={isMobileApp ? undefined : () => setShowLandingForLoggedIn(true)}
      />
    </>
  );
}

const PublicBlogPage = lazy(() => import('./components/pages/PublicBlogPage.jsx'));

export default function App() {
  const blogRoute = /^\/blog(?:\/([a-z0-9-]+))?\/?$/i.exec(window.location.pathname);
  return (
    <Provider store={store}>
      <ThemeProvider>
        {blogRoute ? (
          <Suspense fallback={null}>
            <PublicBlogPage slug={blogRoute[1]?.toLowerCase()} />
          </Suspense>
        ) : <MainApp />}
      </ThemeProvider>
    </Provider>
  );
}
