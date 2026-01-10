## 🐞 Bug Fixes Summary

### Mandatory Bugs (As per Assignment)

1. Double Fetch Issue  
- Fixed duplicate task loading on page refresh.
- Ensured fetch runs exactly once.

2. Undo Snackbar Bug  
- Reset `lastDeletedTask` and deletion state when snackbar closes.
- Undo only works during active snackbar window.

3. Unstable Sorting  
- Implemented stable sorting using:
  - ROI → Priority → Title/ID (tie breaker)
- Removed UI flickering.

4. Double Dialog Opening  
- Stopped event propagation.
- Isolated click handlers for View, Edit, and Delete dialogs.

5. ROI Calculation & Validation  
- Prevented NaN and Infinity.
- Handled `time = 0`.
- Added number validation.
- Formatted ROI to 2 decimals.

---

### 🛠 Additional Improvements & Bugs Identified

These were not explicitly mentioned in the assignment but were identified and fixed to improve stability and UX:

- 🔢 String to Number Conversion  
  Ensured Revenue and Time are always treated as numbers before calculation and sorting.

- 📊 Summary Metrics Recalculation  
  Summary stats (total revenue, average ROI, grade) now always recompute from the latest task state.

- 🔁 Undo Race Condition  
  Undo now only restores the *most recently deleted* task, even with rapid deletions.

- 🧹 Empty State UX  
  Added proper UI when no tasks exist:  
  “No tasks yet. Add your first task.”

- 🛡 ROI Defensive Programming  
  Added validation for invalid input cases and formatting for consistent output.

---


