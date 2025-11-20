import Navbar from "@/components/Navbar";
import ValidateToken from "@/components/ValidateToken";

export default function GuestLayout({ children }) {
  return (
    <ValidateToken>
      <Navbar />
      {children}
    </ValidateToken>
  );
}
