# 01 — LAYOUT ARCHITECTURE AUDIT

* **Header ([src/components/layout/Header.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/layout/Header.tsx)):** `sticky top-0`, `81px` height; desktop nav `hidden lg:flex`, mobile toggle/drawer `lg:hidden` (`1024px` breakpoint).
* **Hero ([src/components/home/Hero.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/home/Hero.tsx)):** `grid-cols-1 lg:grid-cols-12` (`lg:col-span-7` text + `lg:col-span-5` `HeroDoctorVisual`), no fixed height, `overflow-hidden` for ambient blur accents.
* **Appointment ([src/components/appointment/AppointmentExperience.tsx](file:///Users/user/Developer/Dr_Shankha_Shubhro_Ghosh_P1/src/components/appointment/AppointmentExperience.tsx)):** `overflow-x-clip` on routine `<section>`, local `overflow-x-auto` on `min-w-[760px]` table.
