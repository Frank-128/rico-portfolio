import Link from "next/link";
import React from "react";

function Header() {
  return (
    <div className="w-full sticky  inset-0 text-gray-100 border-b-[0.3px] border-gray-600 flex justify-between items-center p-3 ">
      <h1>Rico</h1>
      <div>
        <ul className="flex gap-3">
          <li>
            <Link href={"/"}>Portifolio</Link>
          </li>
          <li>
            <Link href={"/contact-me"}>
            Contact Me
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Header;
