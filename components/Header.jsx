import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <>
      <nav className="fixed left-0 top-0 right-0 bg-background/80 backdrop-blur-xl z-20">
        <div className="px-6 py-4 max-w-7xl mx-auto flex items-center justify-between">
          {/* logo */}
          <Link href={"/"} className="flex items-center">
            <Image
              src="/spott.png"
              alt="spott logo"
              width={100}
              height={100}
            />

            {/* pro bdge */}
          </Link>
          {/* search & location -desktop */}
          {/* right side action */}
        </div>
        {/* search & location -mobile below header */}
      </nav>

      {/* modals */}
    </>
  );
};

export default Header;


echo "# spott" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/RohitMaurya139/spott.git
git push -u origin main 