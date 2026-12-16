import { footerLinks } from "../constants";

const Footer = () => {
  return (
    <footer className="py-8 sm:px-10 px-5 bg-black border-t border-white/[0.08]">
      <div className="screen-max-width">
        <div className="space-y-1">
          <p className="font-medium text-gray text-xs leading-relaxed">
            More ways to shop:{" "}
            <a href="#design" className="underline text-blue hover:text-white transition-colors">
              Find an Apple Store
            </a>{" "}
            or{" "}
            <a href="#design" className="underline text-blue hover:text-white transition-colors">
              other retailer
            </a>{" "}
            near you.
          </p>
          <p className="font-medium text-gray text-xs">Or call 000800-040-1966</p>
        </div>

        <div className="bg-neutral-800 my-5 h-[1px] w-full" />

        <div className="flex md:flex-row flex-col md:items-center justify-between gap-3">
          <p className="font-medium text-gray text-xs">
            Copyright &copy; {new Date().getFullYear()} Apple Inc. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-y-1">
            {footerLinks.map((link, i) => (
              <li key={link} className="font-medium text-gray text-xs inline-flex items-center">
                <a href="#" className="hover:text-white transition-colors">
                  {link}
                </a>
                {i !== footerLinks.length - 1 && (
                  <span className="mx-2 text-neutral-600" aria-hidden="true">
                    |
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
