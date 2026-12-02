# 08 — ROOT-CAUSE ANALYSIS

* **No active defects reproduced** in the current working tree.
* Earlier user-reported header overlap (`scrollY > 0`) is normal `sticky top-0` (`81px`) scroll behaviour; at `scrollY = 0`, `<h1>` is the topmost painted element at `100%`–`300%` zoom.
