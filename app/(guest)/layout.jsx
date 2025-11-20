import Navbar from "@/components/Navbar";

export default function GuestLayout({ children }) {
  return (
    <section>
      <Navbar>{children}</Navbar>
    </section>
  );
}
