import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { openAuthModal, openSignOutModal, openProfileModal, openUpgradeModal } from '../../store/authSlice.js';
import { useTheme } from '../../context/ThemeContext.jsx';
import LandingPageView from './LandingPageView.jsx';
import { readPageLayout } from './PublicPageBlocks.jsx';

export default function LandingPage({ onReturnDashboard }) {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const { isDark, toggleTheme } = useTheme();

  return (
    <LandingPageView
      user={user} isDark={isDark} toggleTheme={toggleTheme}
      layout={readPageLayout('home')}
      onReturnDashboard={onReturnDashboard}
      onAuth={mode => dispatch(openAuthModal(mode))}
      onUpgrade={() => dispatch(openUpgradeModal())}
      onProfile={() => dispatch(openProfileModal())}
      onSignOut={() => dispatch(openSignOutModal())}
    />
  );
}
