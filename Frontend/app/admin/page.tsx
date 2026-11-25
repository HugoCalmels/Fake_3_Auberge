import type { Metadata } from "next";

// Page technique : ne doit pas apparaître dans les résultats de recherche.
export const metadata: Metadata = { robots: { index: false, follow: false } };

import AdminPage from "@/features/admin/pages/AdminPage";

export default AdminPage;
