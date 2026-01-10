
---

## 📌 Project Goal

Fix all **mandatory bugs** mentioned in the assignment and identify & resolve **additional issues** to make the app:

- Stable  
- Deterministic  
- Bug-free  
- Production-ready  

---

## 🐞 Mandatory Bugs Fixed

### 1️⃣ Double Fetch Issue
**Problem:** Task loading function was called twice on page load.  
**Fix:**
- Ensured the fetch logic runs exactly once.
- Removed duplicate calls and improper effect triggers.

**Result:**
- No duplicate console logs.
- No duplicate task entries.
- Single data initialization.

---

### 2️⃣ Undo Snackbar State Bug
**Problem:** Old deleted tasks could be restored after snackbar closed.  
**Fix:**
- Reset `lastDeletedTask` and deletion flags when snackbar closes.
- Undo only works while snackbar is active.

**Result:**
- No phantom task recovery.
- Undo works only for the most recent deletion.

---

### 3️⃣ Unstable Sorting (ROI Tie Issue)
**Problem:** Tasks with same ROI and priority reordered randomly.  
**Fix:**
- Implemented stable sorting:
  - ROI → Priority → Title / ID (tie-breaker)

**Result:**
- Sorting is deterministic.
- No flickering or reshuffling.

---

### 4️⃣ Double Dialog Opening
**Problem:** Clicking Edit/Delete also opened the View dialog.  
**Fix:**
- Stopped event propagation.
- Isolated click handlers.

**Result:**
- Edit opens only Edit dialog.
- Delete opens only Delete dialog.
- Row click opens only View dialog.

---

### 5️⃣ ROI Calculation & Validation
**Problem:** ROI showed NaN, Infinity, or broke with invalid inputs.  
**Fix:**
- Time = 0 → ROI = `0` or `"—"`
- Prevented invalid calculations.
- Converted inputs to numbers.
- Formatted ROI to 2 decimals.

**Result:**
- No NaN or Infinity.
- ROI is always valid and readable.

---

## 🛠 Additional Bugs & Improvements Implemented

These were not explicitly required but were identified and fixed to improve stability and UX:

- 🔢 **String → Number Conversion**
  Ensured Revenue and Time are always treated as numbers before calculation and sorting.

- 📊 **Summary Metrics Recalculation**
  Total revenue, efficiency, average ROI, and grade now always recompute from the latest task state.

- 🔁 **Undo Race Condition Handling**
  Undo always restores only the most recently deleted task, even during rapid deletions.

- 🧹 **Empty State UX**
  Added a proper empty state UI:
  > “No tasks yet. Add your first task.”

- 🛡 **Defensive ROI Logic**
  Added strict validation and formatting to prevent UI breakage.

- 📐 **Stable In-Memory State Handling**
  Ensured consistent state updates without accidental duplication or stale values.

---

## 🧪 Unit Tests Added (Additional Engineering Work)

To prevent regressions and ensure business logic stability:

### ROI Logic Tests
Tests cover:
- Normal ROI calculation  
- Time = 0 handling  
- Invalid inputs  
- NaN and Infinity prevention  
- Decimal formatting  

### Sorting Logic Tests
Tests cover:
- Stable ordering when ROI & priority match  
- Priority order: High > Medium > Low  
- Tie-breaker correctness  
- Deterministic output on every run  

This guarantees long-term correctness even if UI code changes.

---


