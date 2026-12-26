import GuestLayout from "@/layouts/guest-layout";
import facebook_logo from "@/assets/facebook_logo.svg";
import x_logo from "@/assets/x_logo.svg";

export default function Footer() {
  return (
    <section className="bg-white py-4 border border-top-2">
      <GuestLayout className="flex items-center justify-between">
        <div>
            <p className="text-sm">&copy; 2026</p>
        </div>

        <div className="flex gap-4">
          <img
            src={facebook_logo}
            style={{ height: 24, width: 24 }}
            className="cursor-pointer"
          />
          <img
            src={x_logo}
            style={{ height: 24, width: 24 }}
            className="cursor-pointer"
          />
        </div>
      </GuestLayout>
    </section>
  );
}
