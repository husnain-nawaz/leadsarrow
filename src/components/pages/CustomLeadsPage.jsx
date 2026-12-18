import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Plus,
  Search,
  RefreshCw,
  Trash2,
  Download,
  Building2,
  Mail,
  Phone,
  MapPin,
  Shield,
  ShieldCheck,
  Lock,
  UserCheck,
  ExternalLink,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  Database,
  ChevronLeft,
  ChevronRight,
  Folder,
  Layers,
  FolderPlus,
  CheckCircle2,
  X,
  Pencil,
  Eye,
  Bookmark
} from 'lucide-react';
import {
  setAddLeadModalOpen,
  toggleSelectLead,
  selectAllCurrentPageLeads,
  clearSelectedLeads,
  setActiveLead
} from '../../store/leadsSlice.js';
import {
  appendLeadsToSavedList,
  incrementTargetListCount,
  fetchSavedLists,
  setSavedListsModalOpen
} from '../../store/savedListsSlice.js';
import { showToast } from '../../store/toastSlice.js';
import TopLoadingBar from '../layout/TopLoadingBar.jsx';
import { openAuthModal, openUpgradeModal } from '../../store/authSlice.js';
import {
  fetchCustomLeadsFromServerApi,
  deleteCustomLeadOnServerApi,
  createCustomClusterOnServerApi,
  deleteCustomClusterOnServerApi
} from '../../services/api.js';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal.jsx';
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js';
import ConfirmExportModal from '../modals/ConfirmExportModal.jsx';
import EditCustomLeadModal from '../modals/EditCustomLeadModal.jsx';
import RenameClusterModal from '../modals/RenameClusterModal.jsx';

export default function CustomLeadsPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const userId = user?.id || null;
  const customLeadsVersion = useSelector((state) => state.leads.customLeadsVersion);
  const lastAddedCustomLead = useSelector((state) => state.leads.lastAddedCustomLead);
  const { selectedLeadIds = [] } = useSelector((state) => state.leads);
  const { targetListForAdding, lists = [], firestoreLists = [] } = useSelector((state) => state.savedLists);
  const [isAddingToTarget, setIsAddingToTarget] = useState(false);

  // Target list lead IDs set for preventing duplicate additions & showing disabled/dimmed state
  const targetListLeadIds = useMemo(() => {
    if (!targetListForAdding?.id) return new Set();
    const liveList = (lists || []).find((l) => l.id === targetListForAdding.id) ||
                     (firestoreLists || []).find((l) => l.id === targetListForAdding.id);
    const ids = (liveList?.leadIds && liveList.leadIds.length > 0)
      ? liveList.leadIds
      : (targetListForAdding.leadIds || []);
    return new Set(ids.map((id) => String(id)));
  }, [targetListForAdding, lists, firestoreLists]);

  // If in Target List Mode and lists not loaded yet, fetch saved lists
  useEffect(() => {
    if (targetListForAdding && (!lists || lists.length === 0)) {
      dispatch(fetchSavedLists());
    }
  }, [targetListForAdding, lists, dispatch]);

  // Check if current user is on Free Starter tier (max 5 active clusters)
  const isFreeUser =
    user?.role !== 'superadmin' &&
    (!user?.planId ||
      user?.planId === 'free' ||
      user?.plan?.toLowerCase().includes('free'));

  const [leads, setLeads] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [selectedCluster, setSelectedCluster] = useState(() => {
    try {
      const saved = localStorage.getItem('leadsarrow_custom_selected_cluster');
      if (saved && saved !== 'all') return saved;
    } catch (e) {}
    return null;
  });

  // Display limit for horizontal clusters (loads 5 at a time, adds +5 on click)
  const [clusterDisplayLimit, setClusterDisplayLimit] = useState(5);
  const [isClusterLimitModalOpen, setIsClusterLimitModalOpen] = useState(false);

  // Horizontal scroll refs and controls
  const clustersScrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('leadsarrow_custom_leads_page_size'));
      if ([10, 25, 50, 100].includes(saved)) return saved;
    } catch (e) {}
    return 25;
  });

  // Modals state
  const [deletingTarget, setDeletingTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [deleteClusterTarget, setDeleteClusterTarget] = useState(null);
  const [isDeletingCluster, setIsDeletingCluster] = useState(false);

  // Edit and Rename targets for custom profile items
  const [editingLeadTarget, setEditingLeadTarget] = useState(null);
  const [renamingClusterTarget, setRenamingClusterTarget] = useState(null);

  const [isCreateClusterModalOpen, setIsCreateClusterModalOpen] = useState(false);
  const [newClusterName, setNewClusterName] = useState('');
  const [newClusterDesc, setNewClusterDesc] = useState('');
  const [isCreatingCluster, setIsCreatingCluster] = useState(false);

  const [isConfirmExportOpen, setIsConfirmExportOpen] = useState(false);
  useBodyScrollLock(isCreateClusterModalOpen || isClusterLimitModalOpen);

  // Persist cluster selection
  useEffect(() => {
    try {
      if (selectedCluster) {
        localStorage.setItem('leadsarrow_custom_selected_cluster', selectedCluster);
      } else {
        localStorage.removeItem('leadsarrow_custom_selected_cluster');
      }
    } catch (e) {}
    setPage(1);
  }, [selectedCluster]);

  // Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const totalLeadsCount = leads.length;
  const totalPages = Math.max(1, Math.ceil(totalLeadsCount / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginatedLeads = useMemo(() => {
    const start = (page - 1) * pageSize;
    return leads.slice(start, start + pageSize);
  }, [leads, page, pageSize]);

  const startIdx = totalLeadsCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = Math.min(totalLeadsCount, page * pageSize);

  // In-memory cache for custom cluster leads to enable instant 0ms, flicker-free cluster switching
  const clusterLeadsCacheRef = useRef({});

  const loadCustomLeads = useCallback(async (clusterOverride, forceRefresh = false) => {
    if (!userId) {
      setLeads([]);
      setClusters([]);
      setLoading(false);
      return;
    }

    const activeCls = clusterOverride !== undefined ? clusterOverride : selectedCluster;
    const cacheKey = `${userId}_${activeCls || ''}_${searchQuery || ''}`;

    // If cluster leads already in memory and not forceRefresh, restore instantly with 0ms delay!
    if (!forceRefresh && clusterLeadsCacheRef.current[cacheKey]) {
      const cached = clusterLeadsCacheRef.current[cacheKey];
      setLeads(cached.leads);
      if (cached.clusters) setClusters(cached.clusters);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetchCustomLeadsFromServerApi(searchQuery, activeCls || '');
      const fetchedClusters = response.clusters || [];
      const fetchedLeads = response.leads || [];

      clusterLeadsCacheRef.current[cacheKey] = {
        leads: fetchedLeads,
        clusters: fetchedClusters
      };

      setClusters(fetchedClusters);
      setLeads(fetchedLeads);

      if (fetchedClusters.length > 0) {
        const clusterNames = fetchedClusters.map((c) => c.name);
        if (!activeCls || !clusterNames.includes(activeCls)) {
          const nextActive = response.activeCluster || clusterNames[0];
          setSelectedCluster(nextActive);
        }
      } else {
        setSelectedCluster(null);
      }
    } catch (err) {
      console.error('Failed to load user custom leads:', err);
      setError(err.message || 'Failed to fetch your custom leads');
    } finally {
      setLoading(false);
    }
  }, [userId, searchQuery, selectedCluster]);

  // Load custom leads on mount or when active cluster/search query changes
  useEffect(() => {
    loadCustomLeads();
  }, [loadCustomLeads]);

  // When a custom lead is added or deleted via Redux actions, immediately clear cache, optimistically update UI, and force-refresh
  const prevCustomVersionRef = useRef(customLeadsVersion);
  useEffect(() => {
    if (prevCustomVersionRef.current === customLeadsVersion) return;
    prevCustomVersionRef.current = customLeadsVersion;

    // Immediately clear in-memory cache so fresh data from server is guaranteed
    clusterLeadsCacheRef.current = {};

    if (lastAddedCustomLead && lastAddedCustomLead.clusterName) {
      const targetCls = lastAddedCustomLead.clusterName;

      // Ensure active cluster switches to the one the lead was added to
      if (selectedCluster !== targetCls) {
        setSelectedCluster(targetCls);
      }

      // Optimistically increment or register target cluster count in the cluster cards
      setClusters((prev) => {
        const exists = prev.some((c) => c.name === targetCls);
        if (exists) {
          return prev.map((c) =>
            c.name === targetCls ? { ...c, leadCount: (c.leadCount || 0) + 1 } : c
          );
        }
        return [
          {
            id: `cls_${Date.now()}`,
            name: targetCls,
            description: `${targetCls} lead cluster`,
            leadCount: 1,
            createdAt: new Date().toISOString()
          },
          ...prev
        ];
      });

      // Optimistically prepend new lead to current view immediately (0ms visual feedback!)
      setLeads((prev) => {
        if (prev.some((l) => l.id === lastAddedCustomLead.id)) return prev;
        return [lastAddedCustomLead, ...prev];
      });

      dispatch(
        showToast({
          message: `Custom lead added to cluster "${targetCls}"!`,
          type: 'success'
        })
      );

      // Force refresh from server for authoritative state
      loadCustomLeads(targetCls, true);
    } else {
      loadCustomLeads(undefined, true);
    }
  }, [customLeadsVersion, lastAddedCustomLead, selectedCluster, loadCustomLeads, dispatch]);

  // Handle lead deletion
  const handleDeleteClick = (leadId, companyName) => {
    setDeletingTarget({ id: leadId, name: companyName });
  };

  const handleConfirmDelete = async () => {
    if (!deletingTarget) return;
    setIsDeleting(true);
    try {
      await deleteCustomLeadOnServerApi(deletingTarget.id);
      setLeads((prev) => prev.filter((l) => l.id !== deletingTarget.id));
      dispatch(
        showToast({
          message: `Permanently deleted "${deletingTarget.name}" from custom leads.`,
          type: 'success'
        })
      );
      setDeletingTarget(null);
      // Invalidate cluster cache on deletion to reload fresh counts
      clusterLeadsCacheRef.current = {};
      loadCustomLeads(undefined, true);
    } catch (err) {
      dispatch(
        showToast({
          message: err.message || 'Failed to delete custom lead from database',
          type: 'error'
        })
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // Handle opening cluster creation modal (with 5-cluster limit check for free users)
  const handleOpenCreateCluster = () => {
    if (!user) {
      dispatch(openAuthModal('login'));
      return;
    }
    if (isFreeUser && validClusters.length >= 5) {
      setIsClusterLimitModalOpen(true);
      return;
    }
    setIsCreateClusterModalOpen(true);
  };

  // Handle cluster creation
  const handleCreateCluster = async (e) => {
    e.preventDefault();
    const trimmed = newClusterName.trim();
    if (!trimmed) return;
    if (isFreeUser && validClusters.length >= 5) {
      setIsCreateClusterModalOpen(false);
      setIsClusterLimitModalOpen(true);
      return;
    }
    setIsCreatingCluster(true);
    try {
      const res = await createCustomClusterOnServerApi({
        name: trimmed,
        description: newClusterDesc.trim() || `${trimmed} lead cluster`
      });
      dispatch(
        showToast({
          message: `Cluster "${trimmed}" created successfully!`,
          type: 'success'
        })
      );
      setNewClusterName('');
      setNewClusterDesc('');
      setIsCreateClusterModalOpen(false);
      setSelectedCluster(trimmed);

      const newClusterObj = res?.cluster || {
        id: `cls_${Date.now()}`,
        name: trimmed,
        description: newClusterDesc.trim() || `${trimmed} lead cluster`,
        leadCount: 0,
        createdAt: new Date().toISOString()
      };

      // Put newly created cluster FIRST (immediately next to "+ Create New Cluster" card)
      setClusters((prev) => [newClusterObj, ...prev.filter((c) => c.name !== trimmed)]);

      clusterLeadsCacheRef.current = {};
      await loadCustomLeads(trimmed, true);

      // Scroll horizontal row to the left (0) so newly created cluster is immediately in view next to pinned card
      setTimeout(() => {
        if (clustersScrollRef.current) {
          clustersScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }, 50);
    } catch (err) {
      dispatch(
        showToast({
          message: err.message || 'Failed to create cluster',
          type: 'error'
        })
      );
    } finally {
      setIsCreatingCluster(false);
    }
  };

  // Handle cluster deletion (all clusters can be deleted, including their leads)
  const handleConfirmDeleteCluster = async () => {
    if (!deleteClusterTarget) return;
    setIsDeletingCluster(true);
    try {
      await deleteCustomClusterOnServerApi(deleteClusterTarget.name);
      dispatch(
        showToast({
          message: `Cluster "${deleteClusterTarget.name}" and its leads have been removed.`,
          type: 'success'
        })
      );
      
      const remainingClusters = clusters.filter((c) => c.name !== deleteClusterTarget.name);
      setClusters(remainingClusters);
      const nextCluster = remainingClusters[0]?.name || null;
      setSelectedCluster(nextCluster);
      setDeleteClusterTarget(null);
      clusterLeadsCacheRef.current = {};
      loadCustomLeads(nextCluster, true);
    } catch (err) {
      dispatch(
        showToast({
          message: err.message || 'Failed to delete cluster',
          type: 'error'
        })
      );
    } finally {
      setIsDeletingCluster(false);
    }
  };

  // Handle renaming of a cluster
  const handleClusterRenamed = (oldName, newName, newDesc) => {
    clusterLeadsCacheRef.current = {};
    setClusters((prev) =>
      prev.map((c) =>
        c.name === oldName
          ? { ...c, name: newName, description: newDesc || c.description }
          : c
      )
    );
    setLeads((prev) =>
      prev.map((l) =>
        (l.clusterName === oldName || l.cluster_name === oldName)
          ? { ...l, clusterName: newName, cluster_name: newName }
          : l
      )
    );
    if (selectedCluster === oldName) {
      setSelectedCluster(newName);
    }
    dispatch(
      showToast({
        message: `Cluster "${oldName}" renamed to "${newName}" successfully!`,
        type: 'success'
      })
    );
  };

  // Handle lead saved/updated
  const handleLeadSaved = (updatedLead) => {
    clusterLeadsCacheRef.current = {};
    setLeads((prev) =>
      prev.map((l) => (String(l.id) === String(updatedLead.id) ? { ...l, ...updatedLead } : l))
    );
    // If reassigned to another cluster, refresh current view
    if (updatedLead.clusterName && selectedCluster && updatedLead.clusterName !== selectedCluster) {
      loadCustomLeads(selectedCluster, true);
    }
    dispatch(
      showToast({
        message: `Lead "${updatedLead.companyName || 'Lead'}" updated successfully!`,
        type: 'success'
      })
    );
  };

  // Valid non-empty clusters
  const validClusters = useMemo(() => {
    return (clusters || []).filter((c) => c && c.name && String(c.name).trim().length > 0);
  }, [clusters]);

  // Keep selectedCluster strictly synchronized with valid loaded clusters
  useEffect(() => {
    if (validClusters.length === 0) {
      if (selectedCluster !== null) {
        setSelectedCluster(null);
        try { localStorage.removeItem('leadsarrow_custom_selected_cluster'); } catch (e) {}
      }
    } else if (selectedCluster && !validClusters.some((c) => (c.name || c.id) === selectedCluster)) {
      setSelectedCluster(validClusters[0].name || validClusters[0].id || null);
    }
  }, [validClusters, selectedCluster]);

  // Displayed slice of clusters (starting with 5, loading +5 progressively)
  const displayedClusters = useMemo(() => {
    return validClusters.slice(0, clusterDisplayLimit);
  }, [validClusters, clusterDisplayLimit]);

  const hasMoreClusters = validClusters.length > clusterDisplayLimit;
  const remainingClustersCount = Math.max(0, validClusters.length - clusterDisplayLimit);

  // Horizontal scroll buttons detection
  const checkScroll = useCallback(() => {
    const el = clustersScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = clustersScrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
      return () => {
        el.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, [checkScroll, displayedClusters]);

  const handleScrollClusters = (dir) => {
    const el = clustersScrollRef.current;
    if (!el) return;
    const distance = 280 * 2;
    el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  // Only selected leads in the currently active cluster can be exported
  const selectedClusterLeads = useMemo(() => {
    return leads.filter((l) => selectedLeadIds.includes(l.id));
  }, [leads, selectedLeadIds]);

  // Selected leads that are not yet in the target list
  const eligibleSelectedClusterLeads = useMemo(() => {
    if (!targetListForAdding) return selectedClusterLeads;
    return selectedClusterLeads.filter((l) => !targetListLeadIds.has(String(l.id)));
  }, [selectedClusterLeads, targetListForAdding, targetListLeadIds]);

  const executeCsvDownload = () => {
    if (!selectedClusterLeads.length) return;
    const headers = [
      'Cluster / Group',
      'Company Name',
      'Domain',
      'Industry',
      'Employees',
      'Revenue Range',
      'Country',
      'City',
      'Contact Name',
      'Job Title',
      'Seniority',
      'Work Email',
      'Direct Phone',
      'Buying Intent Score'
    ];

    const rows = selectedClusterLeads.map((l) => [
      l.clusterName || 'General',
      l.companyName,
      l.domain,
      l.industry,
      l.employeeCount || l.employeeRange,
      l.revenueRange,
      l.country,
      l.city,
      l.contactName,
      l.contactTitle,
      l.seniority,
      l.contactEmail,
      l.contactPhone,
      l.buyingIntentScore
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((r) => r.map((val) => `"${String(val ?? '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `custom_leads_${(selectedCluster || 'cluster').replace(/[^a-z0-9]/gi, '_').toLowerCase()}_selected_${selectedClusterLeads.length}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    dispatch(
      showToast({
        message: `Exported ${selectedClusterLeads.length} lead${selectedClusterLeads.length === 1 ? '' : 's'} from cluster "${selectedCluster || 'General'}" to CSV.`,
        type: 'success'
      })
    );
  };

  const handleOpenExportConfirm = () => {
    if (selectedClusterLeads.length === 0) {
      dispatch(
        showToast({
          message: 'Please select leads in the table using the checkboxes before exporting.',
          type: 'warning'
        })
      );
      return;
    }
    setIsConfirmExportOpen(true);
  };

  const handleConfirmExportCsv = () => {
    setIsConfirmExportOpen(false);
    executeCsvDownload();
  };

  const handleAddSelectedToTargetList = async () => {
    const leadsToAdd = eligibleSelectedClusterLeads;
    if (!targetListForAdding || !leadsToAdd.length) {
      if (selectedClusterLeads.length > 0) {
        dispatch(
          showToast({
            message: `Selected custom lead(s) are already added to "${targetListForAdding?.name}".`,
            type: 'info'
          })
        );
      }
      return;
    }
    setIsAddingToTarget(true);
    try {
      const idsToAdd = leadsToAdd.map((l) => l.id);
      const action = await dispatch(
        appendLeadsToSavedList({
          listId: targetListForAdding.id,
          leadIds: idsToAdd
        })
      );
      if (appendLeadsToSavedList.fulfilled.match(action)) {
        const addedCount = action.payload?.addedCount !== undefined
          ? action.payload.addedCount
          : idsToAdd.length;
        if (addedCount > 0) {
          dispatch(incrementTargetListCount(addedCount));
        }
        const clusterIdSet = new Set(leads.map((l) => l.id));
        const remaining = selectedLeadIds.filter((id) => !clusterIdSet.has(id));
        dispatch(clearSelectedLeads());
        if (remaining.length > 0) {
          dispatch(selectAllCurrentPageLeads(remaining));
        }
        await dispatch(fetchSavedLists());
        if (typeof window !== 'undefined' && window.innerWidth >= 640) {
          dispatch(
            showToast({
              message: addedCount > 0
                ? `Added ${addedCount} custom lead(s) to "${targetListForAdding.name}"!`
                : `Selected leads are already in "${targetListForAdding.name}".`,
              type: addedCount > 0 ? 'success' : 'info'
            })
          );
        }
      } else {
        throw new Error(action.payload || 'Failed to add custom leads to target list');
      }
    } catch (err) {
      dispatch(
        showToast({
          message: err?.message || 'Failed to add custom leads to target list',
          type: 'error'
        })
      );
    } finally {
      setIsAddingToTarget(false);
    }
  };

  const totalAllClusterLeads = useMemo(() => {
    return clusters.reduce((sum, c) => sum + (c.leadCount || 0), 0);
  }, [clusters]);

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen pb-28">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 dark:text-white font-display tracking-tight">
                My Custom Leads
              </h1>
              <span
                title="Private Profile Workspace"
                className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/80"
              >
                <Lock className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Clean Minimal Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800/60 text-xs">
              <span className="text-orange-700 dark:text-orange-400 hidden sm:inline">Total Leads: </span>
              <span className="text-orange-700 dark:text-orange-400 sm:hidden">Leads: </span>
              <span className="font-bold text-orange-600 dark:text-orange-400 font-mono">
                {totalAllClusterLeads}
              </span>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateCluster}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-semibold text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/40 border border-orange-300 dark:border-orange-800 hover:bg-orange-100 dark:hover:bg-orange-900/40 rounded-xl transition-colors cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span>+ New Cluster</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!user) {
                  dispatch(openAuthModal('login'));
                  return;
                }
                if (validClusters.length === 0) {
                  handleOpenCreateCluster();
                  return;
                }
                dispatch(
                  setAddLeadModalOpen({
                    open: true,
                    cluster: selectedCluster || validClusters[0]?.name || ''
                  })
                );
              }}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-colors cursor-pointer shadow-xs active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Custom Lead</span>
              <span className="sm:hidden">+ Lead</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 space-y-6">
        {!user ? (
          // Unauthenticated State
          <div className="max-w-md mx-auto my-12 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-8 text-center shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display mb-1.5">
              Sign In to Access Your Private Leads
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              Custom leads and clusters are strictly isolated to your individual private workspace. Please sign in or create an account to view and create your private custom lead clusters.
            </p>
            <button
              type="button"
              onClick={() => dispatch(openAuthModal('login'))}
              className="w-full py-2.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Sign In / Create Account
            </button>
          </div>
        ) : (
          <>
            {/* 1. CLUSTERS / GROUPS COMPONENTS SECTION */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span>Lead Clusters & Target Groups</span>
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isFreeUser
                      ? 'Free plan: Up to 5 clusters total · 1,000 leads per cluster.'
                      : 'Plan allowance: Up to 50 clusters daily · 1,000 lifetime · 5,000 leads per cluster.'}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {validClusters.length} {validClusters.length === 1 ? 'Cluster' : 'Clusters'}
                    </span>
                    <span>·</span>
                    <span>{totalAllClusterLeads} Total Private Leads</span>
                  </div>

                  {/* Clean Header Navigation Arrows - Never overlapping any cards */}
                  <div className="flex items-center gap-1 pl-2.5 border-l border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleScrollClusters('left')}
                      disabled={!canScrollLeft}
                      className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      title="Scroll left"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScrollClusters('right')}
                      disabled={!canScrollRight}
                      className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      title="Scroll right"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cluster Components Row: First Card (+ Create New Cluster) is Pinned / Non-scrollable */}
              <div className="flex items-stretch gap-3">
                {/* PINNED FIRST CARD: + Create New Cluster (Compact on mobile) */}
                <div
                  onClick={handleOpenCreateCluster}
                  className={`shrink-0 w-44 sm:w-60 p-2.5 sm:p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer flex flex-col justify-between group min-h-[120px] sm:min-h-[148px] ${
                    isFreeUser && validClusters.length >= 5
                      ? 'border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 hover:border-amber-500'
                      : 'border-slate-300 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 bg-white dark:bg-slate-900 hover:bg-orange-50/20 dark:hover:bg-orange-950/20 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform shrink-0">
                      <FolderPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    {isFreeUser ? (
                      <span
                        className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono ${
                          validClusters.length >= 5
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {validClusters.length} / 5 Used
                      </span>
                    ) : (
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {validClusters.length} Clusters
                      </span>
                    )}
                  </div>

                  <div className="my-1.5 sm:my-2 text-left">
                    <h3 className="font-bold text-xs sm:text-xs text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      + Create Cluster
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight line-clamp-1 sm:line-clamp-2">
                      Group leads by campaign or niche
                    </p>
                  </div>

                  <div className="pt-1.5 sm:pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] sm:text-[11px]">
                    {isFreeUser && validClusters.length >= 5 ? (
                      <span className="text-[9px] sm:text-[10px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Limit reached</span>
                      </span>
                    ) : (
                      <span className="text-[9px] sm:text-[10px] font-semibold text-orange-600 dark:text-orange-400">
                        + Add cluster
                      </span>
                    )}
                    <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                      Private
                    </span>
                  </div>
                </div>

                {/* SCROLLABLE TRACK FOR CLUSTERS WITH THEMED SCROLLBAR */}
                <div className="relative flex-1 min-w-0 flex items-stretch">
                  <div
                    ref={clustersScrollRef}
                    className="flex items-stretch gap-3 overflow-x-auto scroll-smooth py-1 px-0.5 cluster-horizontal-scrollbar flex-1"
                  >
                    {displayedClusters.map((cluster) => {
                      const isSelected = selectedCluster === cluster.name;
                      return (
                        <div
                          key={cluster.id || cluster.name}
                          onClick={() => setSelectedCluster(cluster.name)}
                          className={`shrink-0 w-44 sm:w-60 p-2.5 sm:p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between min-h-[120px] sm:min-h-[148px] ${
                            isSelected
                              ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/30 shadow-md ring-2 ring-orange-400/20'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-orange-100/70 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold shrink-0">
                              <Folder className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300">
                                {cluster.leadCount || 0} leads
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setRenamingClusterTarget(cluster);
                                }}
                                title={`Rename cluster "${cluster.name}"`}
                                className="p-1 text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/50 rounded transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteClusterTarget(cluster);
                                }}
                                title={`Delete cluster "${cluster.name}"`}
                                className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="my-1 sm:my-2 text-left">
                            <h3 className="font-bold text-xs text-slate-900 dark:text-white truncate" title={cluster.name}>
                              {cluster.name}
                            </h3>
                            {cluster.description &&
                              cluster.description.toLowerCase() !== `${cluster.name.toLowerCase()} lead cluster` &&
                              cluster.description.toLowerCase() !== 'target account cluster' && (
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1" title={cluster.description}>
                                  {cluster.description}
                                </p>
                              )}
                          </div>

                          <div className="pt-1.5 sm:pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] sm:text-[11px]">
                            <span className={`font-semibold ${isSelected ? 'text-orange-600 dark:text-orange-400' : 'text-slate-500'}`}>
                              {isSelected ? '● Active' : 'Click to view'}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                dispatch(setAddLeadModalOpen({ open: true, cluster: cluster.name }));
                              }}
                              className="inline-flex items-center gap-1 font-bold text-orange-600 hover:text-orange-700 dark:text-orange-400 hover:underline"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Lead</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Modern "Load Next Clusters" Action Card with Actual Modern Button */}
                    {hasMoreClusters && (
                      <div
                        onClick={() => setClusterDisplayLimit((prev) => prev + 5)}
                        className="shrink-0 w-44 sm:w-60 p-2.5 sm:p-4 rounded-xl bg-gradient-to-b from-orange-500/[0.08] via-amber-500/[0.04] to-white dark:to-slate-900 border border-orange-400/40 dark:border-orange-500/30 hover:border-orange-500 dark:hover:border-orange-400 shadow-xs hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-200 cursor-pointer flex flex-col justify-between items-center text-center group min-h-[120px] sm:min-h-[148px]"
                      >
                        {/* Top: Pill Badge */}
                        <div className="w-full flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-orange-100/90 dark:bg-orange-950/80 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                            <span>{remainingClustersCount} Left</span>
                          </span>

                          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                            +{Math.min(5, remainingClustersCount)}
                          </span>
                        </div>

                        {/* Center: Action Button */}
                        <div className="w-full my-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setClusterDisplayLimit((prev) => prev + 5);
                            }}
                            className="w-full py-2 px-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 group-hover:shadow-orange-500/35 group-hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                            <span>Next 5</span>
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform stroke-[2.5]" />
                          </button>
                        </div>

                        {/* Bottom: Subtitle text */}
                        <div className="w-full pt-1.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-center text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400">
                          <span>Reveals next {Math.min(5, remainingClustersCount)} clusters</span>
                        </div>
                      </div>
                    )}

                    {validClusters.length === 0 && (
                      <div className="flex-1 min-h-[140px] flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-center">
                        <Folder className="w-6 h-6 text-slate-400 mb-1.5" />
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          No clusters created yet
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Click "+ Create New Cluster" on the left to start organizing your custom leads.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. LEADS TOOLBAR & TABLE FOR ACTIVE CLUSTER */}
            <div className="space-y-3">
              {/* Active Cluster Title & Search Controls */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60 font-bold text-xs">
                    <Folder className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                    <span>
                      Cluster: {selectedCluster || 'No Cluster Selected'}
                    </span>
                    {selectedCluster && (
                      <button
                        type="button"
                        onClick={() => {
                          const clsObj = clusters.find((c) => c.name === selectedCluster) || { name: selectedCluster };
                          setRenamingClusterTarget(clsObj);
                        }}
                        title={`Rename cluster "${selectedCluster}"`}
                        className="p-0.5 text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-200 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                    )}
                    <span className="font-mono text-[10px] ml-1 opacity-75">
                      ({leads.length} leads)
                    </span>
                  </div>
                </div>

                {/* Search in this cluster */}
                <div className="flex items-center gap-2 flex-1 max-w-md">
                  <div className="relative w-full">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search leads in cluster..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-orange-600"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => loadCustomLeads()}
                    disabled={loading}
                    title="Refresh leads"
                    className="p-1.5 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleOpenExportConfirm}
                    disabled={selectedClusterLeads.length === 0}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-2xs ${
                      selectedClusterLeads.length > 0
                        ? 'bg-orange-600 hover:bg-orange-700 text-white font-bold shadow-xs active:scale-95'
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60 cursor-not-allowed'
                    }`}
                    title={
                      selectedClusterLeads.length === 0
                        ? 'Select leads in the table using checkboxes to export'
                        : `Export ${selectedClusterLeads.length} selected lead(s) to CSV`
                    }
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {selectedClusterLeads.length > 0
                        ? `Export (${selectedClusterLeads.length})`
                        : 'Export CSV (0)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (validClusters.length === 0) {
                        handleOpenCreateCluster();
                        return;
                      }
                      dispatch(
                        setAddLeadModalOpen({
                          open: true,
                          cluster: selectedCluster || validClusters[0]?.name || ''
                        })
                      );
                    }}
                    className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer shadow-xs active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {selectedCluster ? `+ Add to ${selectedCluster}` : '+ Add Lead'}
                    </span>
                    <span className="sm:hidden">+ Add</span>
                  </button>
                </div>
              </div>

              {/* Bulk Selection Notification Bar for Selected Custom Leads */}
              {selectedClusterLeads.length > 0 && (
                <div className="bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/60 px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs animate-in fade-in duration-150 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span className="font-semibold text-orange-900 dark:text-orange-200">
                      {selectedClusterLeads.length} custom lead{selectedClusterLeads.length === 1 ? '' : 's'} selected in "{selectedCluster}"
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {targetListForAdding ? (
                      <button
                        type="button"
                        disabled={isAddingToTarget || eligibleSelectedClusterLeads.length === 0}
                        onClick={handleAddSelectedToTargetList}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 active:scale-95 disabled:opacity-50 transition-colors shadow-xs cursor-pointer disabled:cursor-not-allowed"
                      >
                        {isAddingToTarget ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {eligibleSelectedClusterLeads.length > 0
                            ? `Add (${eligibleSelectedClusterLeads.length}) to "${targetListForAdding.name}"`
                            : `Already in "${targetListForAdding.name}"`}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => dispatch(setSavedListsModalOpen(true))}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-orange-950/40 hover:text-orange-600 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5 text-orange-500" />
                        <span>Add to Saved List</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleOpenExportConfirm}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors shadow-xs cursor-pointer active:scale-95"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV ({selectedClusterLeads.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const clusterIdSet = new Set(leads.map((l) => l.id));
                        const remaining = selectedLeadIds.filter((id) => !clusterIdSet.has(id));
                        dispatch(clearSelectedLeads());
                        if (remaining.length > 0) {
                          dispatch(selectAllCurrentPageLeads(remaining));
                        }
                      }}
                      className="px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Deselect All
                    </button>
                  </div>
                </div>
              )}

              {/* Table / Empty State Container */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs flex-1 flex flex-col min-h-[460px] relative transition-all duration-200">
                {/* Active progressive loading runner */}
                <TopLoadingBar loading={loading} height="h-1" />

                {validClusters.length === 0 ? (
                  /* No Clusters Yet Clean Empty State */
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center mx-auto mb-3 border border-orange-200/50 dark:border-orange-800/50">
                      <FolderPlus className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      No custom clusters created yet
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
                      Custom leads are organized strictly into clusters. Create your first cluster to start adding targeted decision makers.
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenCreateCluster}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Create First Cluster</span>
                    </button>
                  </div>
                ) : error ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200">
                    <AlertCircle className="w-8 h-8 text-rose-600 dark:text-rose-400 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">Unable to load cluster leads</h3>
                    <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">{error}</p>
                    <button
                      type="button"
                      onClick={() => loadCustomLeads(undefined, true)}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                    >
                      Try Again
                    </button>
                  </div>
                ) : leads.length === 0 ? (
                  /* Empty Cluster Leads */
                  loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                      <div role="progressbar" aria-label="Cluster leads" className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center mx-auto mb-3 border border-orange-200/50 dark:border-orange-800/50">
                        <Folder className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                        No custom leads in cluster "{selectedCluster}" yet
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
                        You can add targeted B2B decision makers directly into cluster "{selectedCluster}".
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(
                            setAddLeadModalOpen({
                              open: true,
                              cluster: selectedCluster
                            })
                          );
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>+ Add First Lead to "{selectedCluster}"</span>
                      </button>
                    </div>
                  )
                ) : (
                  /* Leads Table with smooth transitions */
                  <div className={`flex-1 flex flex-col min-h-0 transition-opacity duration-200 ${loading ? 'opacity-65 pointer-events-none' : 'opacity-100'}`}>
                    <div className="overflow-x-auto flex-1 min-h-0">
                      <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50/80 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          <th className="py-3 px-3 w-10 text-center">
                            <input
                              type="checkbox"
                              checked={
                                paginatedLeads.length > 0 &&
                                paginatedLeads.filter((l) => !(Boolean(targetListForAdding) && targetListLeadIds.has(String(l.id)))).length > 0 &&
                                paginatedLeads
                                  .filter((l) => !(Boolean(targetListForAdding) && targetListLeadIds.has(String(l.id))))
                                  .every((l) => selectedLeadIds.includes(l.id))
                              }
                              disabled={
                                paginatedLeads.length === 0 ||
                                (Boolean(targetListForAdding) && paginatedLeads.every((l) => targetListLeadIds.has(String(l.id))))
                              }
                              onChange={() => {
                                const selectablePageIds = paginatedLeads
                                  .filter((l) => !(Boolean(targetListForAdding) && targetListLeadIds.has(String(l.id))))
                                  .map((l) => l.id);
                                if (!selectablePageIds.length) return;
                                dispatch(selectAllCurrentPageLeads(selectablePageIds));
                              }}
                              className="w-3.5 h-3.5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:cursor-not-allowed"
                              title={
                                Boolean(targetListForAdding) && paginatedLeads.every((l) => targetListLeadIds.has(String(l.id)))
                                  ? `All leads on this page are already in "${targetListForAdding.name}"`
                                  : 'Select all eligible leads on this page'
                              }
                            />
                          </th>
                          <th className="py-3 px-4">Company & Domain</th>
                          <th className="py-3 px-4">Cluster / Group</th>
                          <th className="py-3 px-4">Decision Maker</th>
                          <th className="py-3 px-4">Direct Contact & Verification</th>
                          <th className="py-3 px-4">Employees</th>
                          <th className="py-3 px-4">Annual Revenue</th>
                          <th className="py-3 px-4">HQ Location</th>
                          <th className="py-3 px-4 text-center">Intent</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans">
                        {paginatedLeads.map((lead) => {
                          const isAlreadyInList = Boolean(targetListForAdding) && targetListLeadIds.has(String(lead.id));
                          const isChecked = !isAlreadyInList && selectedLeadIds.includes(lead.id);

                          return (
                            <tr
                              key={lead.id}
                              onClick={() => dispatch(setActiveLead(lead))}
                              className={`transition-colors ${
                                isAlreadyInList
                                  ? 'opacity-50 bg-slate-50/50 dark:bg-slate-800/30 cursor-not-allowed hover:bg-slate-50/70 dark:hover:bg-slate-800/50'
                                  : isChecked
                                  ? 'bg-orange-50/50 dark:bg-orange-950/25 cursor-pointer'
                                  : 'hover:bg-slate-50/60 dark:hover:bg-slate-800/40 cursor-pointer'
                              }`}
                              title={isAlreadyInList ? `Already added to target list "${targetListForAdding?.name}"` : undefined}
                            >
                              {/* Checkbox Column */}
                              <td className="py-3.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                                <input
                                  type="checkbox"
                                  disabled={isAlreadyInList}
                                  checked={isChecked}
                                  onChange={() => !isAlreadyInList && dispatch(toggleSelectLead(lead.id))}
                                  className="w-3.5 h-3.5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                                  title={isAlreadyInList ? `Already added to target list "${targetListForAdding?.name}"` : 'Select lead'}
                                />
                              </td>

                              {/* Column 1: Company & Sector */}
                              <td className="py-3.5 px-4 min-w-[180px]">
                                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                  <span>{lead.companyName}</span>
                                  {lead.domain && (
                                    <a
                                      href={`https://${lead.domain.replace(/^https?:\/\//, '')}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className="text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 inline-flex items-center"
                                      title="Visit domain"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                  <span>{lead.industry || 'Enterprise'}</span>
                                  {lead.fundingStage && (
                                    <span className="ml-1.5 px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-300">
                                      {lead.fundingStage}
                                    </span>
                                  )}
                                </div>
                              </td>

                              {/* Column 2: Cluster / Group Pill */}
                              <td className="py-3.5 px-4 min-w-[130px]">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedCluster(lead.clusterName || 'General');
                                  }}
                                  title={`Filter by cluster "${lead.clusterName || 'General'}"`}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-100/80 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800/70 hover:bg-orange-200 transition-colors cursor-pointer"
                                >
                                  <Folder className="w-2.5 h-2.5 text-orange-600" />
                                  <span>{lead.clusterName || 'General'}</span>
                                </button>
                              </td>

                              {/* Column 3: Decision Maker */}
                              <td className="py-3.5 px-4 min-w-[160px]">
                                <div className="font-semibold text-slate-800 dark:text-slate-200">
                                  {lead.contactName || '—'}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                  {lead.contactTitle || 'Decision Maker'}
                                  {lead.seniority && (
                                    <span className="ml-1 text-[10px] text-slate-400">
                                      • {lead.seniority}
                                    </span>
                                  )}
                                </div>
                              </td>

                              {/* Column 4: Direct Contact */}
                              <td className="py-3.5 px-4 min-w-[190px]">
                                <div className="font-mono text-[11px] text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                  <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span className="truncate">{lead.contactEmail || '—'}</span>
                                </div>
                                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
                                  <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>{lead.contactPhone || '—'}</span>
                                  <span className="ml-auto px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-950/50 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50">
                                    Verified
                                  </span>
                                </div>
                              </td>

                              {/* Column 5: Employees */}
                              <td className="py-3.5 px-4 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                                {lead.employeeRange || (lead.employeeCount ? `${lead.employeeCount}` : '51-200')}
                              </td>

                              {/* Column 6: Annual Revenue */}
                              <td className="py-3.5 px-4 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                                {lead.revenueRange || '$10M - $50M'}
                              </td>

                              {/* Column 7: HQ Location */}
                              <td className="py-3.5 px-4 text-[11px] text-slate-700 dark:text-slate-300 min-w-[140px]">
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>{lead.city ? `${lead.city}, ` : ''}{lead.country || 'USA'}</span>
                                </div>
                              </td>

                              {/* Column 8: Intent */}
                              <td className="py-3.5 px-4 text-center">
                                {isAlreadyInList ? (
                                  <span
                                    className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700/60"
                                    title={`Already in target list "${targetListForAdding?.name}"`}
                                  >
                                    In List
                                  </span>
                                ) : (
                                  <span className="inline-block px-2 py-0.5 rounded-full font-mono text-[11px] font-bold bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800/60">
                                    {lead.buyingIntentScore || 88}
                                  </span>
                                )}
                              </td>

                              {/* Column 9: Actions */}
                              <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center justify-end gap-1">
                                  <button
                                    type="button"
                                    onClick={() => dispatch(setActiveLead(lead))}
                                    title={`View lead dossier for "${lead.companyName || ''}"`}
                                    className="p-1.5 text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 rounded-md transition-colors cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingLeadTarget(lead)}
                                    title={`Edit lead "${lead.companyName || ''}"`}
                                    className="p-1.5 text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 rounded-md transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteClick(lead.id, lead.companyName)}
                                    title="Delete from custom leads"
                                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-md transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Table Footer with Pagination Controls (Fully Responsive) */}
                  <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3">
                      <span>
                        Showing <strong className="font-mono tabular-nums text-slate-900 dark:text-white">{startIdx} - {endIdx}</strong> of{' '}
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-white">{totalLeadsCount}</strong>
                      </span>
                      <span>·</span>
                      <label className="inline-flex items-center gap-1.5 shrink-0">
                        <span className="text-slate-500 dark:text-slate-400">Rows:</span>
                        <select
                          value={pageSize}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setPageSize(val);
                            setPage(1);
                            try {
                              localStorage.setItem('leadsarrow_custom_leads_page_size', String(val));
                            } catch (err) {}
                          }}
                          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-orange-600 cursor-pointer"
                        >
                          <option value={10}>10</option>
                          <option value={25}>25</option>
                          <option value={50}>50</option>
                          <option value={100}>100</option>
                        </select>
                      </label>
                      <span className="hidden sm:inline">·</span>
                      <div className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span>Private</span>
                      </div>
                    </div>

                    {/* Numbered Pagination & Controls (Never overflows screen) */}
                    <div className="flex items-center justify-center sm:justify-end gap-1 max-w-full overflow-x-auto py-0.5">
                      <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap transition-colors shrink-0"
                        title="Previous page"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Previous</span>
                      </button>

                      {(() => {
                        const pages = [];
                        if (totalPages <= 7) {
                          for (let i = 1; i <= totalPages; i++) pages.push(i);
                        } else {
                          pages.push(1);
                          if (page > 3) pages.push('...');
                          const start = Math.max(2, page - 1);
                          const end = Math.min(totalPages - 1, page + 1);
                          for (let i = start; i <= end; i++) pages.push(i);
                          if (page < totalPages - 2) pages.push('....');
                          pages.push(totalPages);
                        }

                        return pages.map((p, idx) => {
                          if (typeof p === 'string') {
                            return (
                              <span
                                key={`ellipsis-${idx}`}
                                className="min-w-5 sm:min-w-6 h-7 px-0.5 sm:px-1 flex items-center justify-center text-xs text-slate-400 select-none font-mono shrink-0"
                              >
                                ...
                              </span>
                            );
                          }

                          const isActive = p === page;
                          return (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPage(p)}
                              className={`min-w-6 sm:min-w-7 h-7 px-1 sm:px-1.5 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center whitespace-nowrap shrink-0 ${
                                isActive
                                  ? 'bg-orange-600 text-white shadow-xs font-semibold'
                                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {p}
                            </button>
                          );
                        });
                      })()}

                      <button
                        type="button"
                        disabled={page >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap transition-colors shrink-0"
                        title="Next page"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            </div>
          </>
        )}
      </div>

      {/* Confirmation Modal for Deleting Single Private Lead */}
      <ConfirmDeleteModal
        isOpen={Boolean(deletingTarget)}
        onClose={() => !isDeleting && setDeletingTarget(null)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
        title="Delete Custom Lead?"
        message="Are you sure you want to permanently delete this custom lead from your private workspace?"
        itemName={deletingTarget?.name}
        confirmText="Yes, Delete Lead"
        cancelText="Cancel"
        dangerNote="This lead will be permanently deleted and cannot be recovered."
      />

      {/* Confirmation Modal for Deleting Cluster */}
      <ConfirmDeleteModal
        isOpen={Boolean(deleteClusterTarget)}
        onClose={() => !isDeletingCluster && setDeleteClusterTarget(null)}
        onConfirm={handleConfirmDeleteCluster}
        loading={isDeletingCluster}
        title={`Delete Cluster "${deleteClusterTarget?.name}"?`}
        message={`Are you sure you want to delete cluster "${deleteClusterTarget?.name}"? All custom leads inside this cluster will also be permanently deleted.`}
        itemName={deleteClusterTarget?.name}
        confirmText="Yes, Delete Cluster"
        cancelText="Cancel"
        dangerNote="All custom leads grouped inside this cluster will be permanently deleted."
      />

      {/* Confirmation Modal for Exporting Selected Custom Leads to CSV */}
      <ConfirmExportModal
        isOpen={isConfirmExportOpen}
        onClose={() => setIsConfirmExportOpen(false)}
        onConfirm={handleConfirmExportCsv}
        title="Confirm Selected Leads CSV Export"
        message={`Are you sure you want to download and export ${selectedClusterLeads.length} selected lead(s) to a CSV spreadsheet?`}
        exportCount={selectedClusterLeads.length}
        targetName={`Cluster "${selectedCluster || 'General'}" (${selectedClusterLeads.length} Selected)`}
        creditCost={0}
        confirmText={`Yes, Download ${selectedClusterLeads.length} Selected Leads (CSV)`}
      />

      {/* Modal: Create New Custom Cluster */}
      {isCreateClusterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="fixed inset-0"
            onClick={() => !isCreatingCluster && setIsCreateClusterModalOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-slate-100 transition-colors">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                  <FolderPlus className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white font-display">
                  Create Lead Cluster
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateClusterModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCluster} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Cluster Name *
                </label>
                <input
                  type="text"
                  required
                  value={newClusterName}
                  onChange={(e) => setNewClusterName(e.target.value)}
                  placeholder="e.g. Enterprise SaaS, FinTech, Q4 Targets..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-orange-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description / Campaign Goal (Optional)
                </label>
                <input
                  type="text"
                  value={newClusterDesc}
                  onChange={(e) => setNewClusterDesc(e.target.value)}
                  placeholder="e.g. Outreach campaign for VP and Director level decision makers"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-orange-600"
                />
              </div>

              <div className="p-3 rounded-lg bg-orange-50/60 dark:bg-orange-950/30 border border-orange-200/60 dark:border-orange-800/40 text-[11px] text-orange-900 dark:text-orange-300 space-y-1">
                <div>Clusters group your custom leads so they stay separated and organized by accounts, niches, or outreach campaigns.</div>
                <div className="font-semibold text-orange-700 dark:text-orange-400">
                  {isFreeUser
                    ? '• Free plan: Up to 5 clusters lifetime · Up to 1,000 leads per cluster.'
                    : '• Plan allowance: Up to 50 clusters daily (1,000 lifetime) · Up to 5,000 leads per cluster.'}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateClusterModalOpen(false)}
                  disabled={isCreatingCluster}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newClusterName.trim() || isCreatingCluster}
                  className="px-4 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold cursor-pointer disabled:opacity-50 transition-colors shadow-xs"
                >
                  {isCreatingCluster ? 'Creating...' : 'Create Cluster'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Free Tier Cluster Limit Reached */}
      {isClusterLimitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="fixed inset-0"
            onClick={() => setIsClusterLimitModalOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 text-center text-slate-900 dark:text-slate-100 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-3.5">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
              Free Plan Cluster Limit Reached (5/5)
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Free Starter accounts can create up to <strong>5 active lead clusters</strong>. You currently have 5 clusters.
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              To create a new cluster, you can <strong>delete an existing cluster</strong> to free up a slot (allowing you to create up to 5 again), or <strong>upgrade your plan</strong> for unlimited clusters.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                autoFocus
                onClick={() => setIsClusterLimitModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Cancel / Keep Existing
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsClusterLimitModalOpen(false);
                  dispatch(openUpgradeModal('starter'));
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Upgrade to Growth ($10/mo)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Cluster Modal */}
      <RenameClusterModal
        isOpen={Boolean(renamingClusterTarget)}
        cluster={renamingClusterTarget}
        onClose={() => setRenamingClusterTarget(null)}
        onRenamed={handleClusterRenamed}
      />

      {/* Edit Custom Lead Modal */}
      <EditCustomLeadModal
        isOpen={Boolean(editingLeadTarget)}
        lead={editingLeadTarget}
        clusters={validClusters}
        onClose={() => setEditingLeadTarget(null)}
        onSave={handleLeadSaved}
      />
    </div>
  );
}
