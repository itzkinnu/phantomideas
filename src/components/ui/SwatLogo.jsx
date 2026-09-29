import Image from "next/image";

const SwatLogo = ({ className = "" }) => (
  <Image
    src="/images/banner-logo.svg"
    alt="Phantom S.W.A.T."
    width={461}
    height={189}
    preload
    className={`h-auto ${className}`}
  />
);

export default SwatLogo;
