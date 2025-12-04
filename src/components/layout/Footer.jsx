import SocialLinks from "../ui/SocialLinks";

function Footer() {
  return (
    <footer className="footer footer-center p-6 bg-base-200 text-base-content mt-12">
      <aside>
        <p className="font-semibold">© {new Date().getFullYear()} Kenzhu Aguilera</p>
        <p className="text-sm opacity-70">
          Built with React, Vite, Tailwind CSS & DaisyUI
        </p>
      </aside>
      <SocialLinks />
    </footer>
  );
}

export default Footer;
