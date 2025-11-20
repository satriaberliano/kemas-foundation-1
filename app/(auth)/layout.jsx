import ValidateToken from "@/components/ValidateToken";

export default function DashboardLayout({ children }) {
  return (
    <section>
      <ValidateToken>{children}</ValidateToken>
    </section>
  );
}
