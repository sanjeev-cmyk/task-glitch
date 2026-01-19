# TaskGlitch Bug Fixes

All 5 bugs in the Task Management Web App have been resolved.

---

## Bug 1: Double Fetch Issue ✅

**Problem:** Tasks loaded twice on startup  
**Cause:** Two `useEffect` hooks fetching `/tasks.json` simultaneously  
**Fix:** Removed duplicate fetch effect and malformed data injection  
**File:** `src/hooks/useTasks.ts`

---

## Bug 2: Undo Snackbar State Not Clearing ✅

**Problem:** Phantom deleted tasks reappeared on multiple undos  
**Cause:** `handleCloseUndo()` was empty, `lastDeleted` never cleared  
**Fix:** Added `clearLastDeleted()` callback to reset state on snackbar close  
**Files:** `src/hooks/useTasks.ts`, `src/context/TasksContext.tsx`, `src/App.tsx`

---

## Bug 3: Unstable Sorting ✅

**Problem:** Tasks with same ROI/priority flickered randomly on each re-render  
**Cause:** Used `Math.random()` as tie-breaker in sort function  
**Fix:** Replaced with deterministic alphabetical sort: `a.title.localeCompare(b.title)`  
**File:** `src/utils/logic.ts`

**Sort Order:**

1. ROI (highest first)
2. Priority (High > Medium > Low)
3. Title (alphabetical A→Z)

---

## Bug 4: Double Dialog Opening ✅

**Problem:** Clicking Edit/Delete also opened View dialog (event bubbling)  
**Cause:** Action buttons inside TableRow triggered both handlers  
**Fix:** Added `e.stopPropagation()` to Edit and Delete buttons; removed XSS vulnerability  
**File:** `src/components/TaskTable.tsx`

---

## Bug 5: ROI Calculation Errors ✅

**Problem:** ROI showed `Infinity` or `NaN` when time=0 or inputs invalid  
**Cause:** No validation in `computeROI()` function  
**Fix:** Return `null` if timeTaken ≤ 0 or non-finite values; format with 2 decimals  
**Files:** `src/utils/logic.ts`, `src/components/TaskTable.tsx`


