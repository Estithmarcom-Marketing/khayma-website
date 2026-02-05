import Image from "next/image";
import mastercard from "@/assets/paying/mastercard.svg";
import tabby from "@/assets/paying/tabby.svg";
import tamara from "@/assets/paying/tamara.svg";
import visa from "@/assets/paying/visa.svg";
import applepay from "@/assets/paying/applepay.svg";
import mada from "@/assets/paying/mada.svg";

export default function PaymentMethods() {
  return (
    <ul className="flex gap-1 items-center flex-wrap">
      <li>
        <Image
          src={mastercard}
          alt="Mastercard"
          width={30}
          height={30}
          style={{ height: "auto" }}
        />
      </li>
      <li>
        <Image
          src={tabby}
          alt="Tabby"
          width={40}
          height={40}
          style={{ height: "auto" }}
        />
      </li>
      <li>
        <Image
          src={tamara}
          alt="Tamara"
          width={40}
          height={40}
          style={{ height: "auto" }}
        />
      </li>
      <li>
        <Image
          src={mada}
          alt="Mada"
          width={40}
          height={40}
          style={{ height: "auto" }}
        />
      </li>
      <li>
        <Image
          src={visa}
          alt="Visa"
          width={40}
          height={40}
          style={{ height: "auto" }}
        />
      </li>
      <li>
        <Image
          src={applepay}
          alt="Apple Pay"
          width={40}
          height={40}
          style={{ height: "auto" }}
        />
      </li>
    </ul>
  );
}
