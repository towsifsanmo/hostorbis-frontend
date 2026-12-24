import Container from "@/components/layout/Container";
import Logo from "../logo";
import Button from "@/components/shared/Button";

import Link from "next/link";

export default function Topbar() {
  return (
    <Container className="lg:flex hidden border-b border-border py-6 lg:px-6 items-center">
      <div className="w-1/3 flex justify-start">
        <Logo />
      </div>

      <div className="w-1/3 flex justify-center">
        <div className="text-base font-medium flex items-center">
         

          <Link
            href="/offers"
            className="text-primary pl-6 hover:underline transition-all"
          >
            Special Offer click here
          </Link>
        </div>
      </div>

      <div className="w-1/3 flex justify-end gap-3">
        <Button size="sm" href="/signin">
          Login
        </Button>

        <Button size="sm" variant="outline" href="/signup">
          Signup
        </Button>
      </div>
    </Container>
  );
}
