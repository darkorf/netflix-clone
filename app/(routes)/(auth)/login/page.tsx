import Link from "next/link";

import { Checkbox } from "@/components/ui/checkbox";
import { Terms } from "../components/Terms/terms";
import { LoginForm } from "./LoginForm/loginForm";

export default async function loginPage() {
  return (
    <div>
      <p className="text-3xl font-bold text-left mb-7"> Iniciar sesion</p>
      <LoginForm />

      <div className="mt-5 text-center">
        <Link href="/" className="hover:underline hover:opacity-70">
          ¿Has olvidado tu contraseña?
        </Link>
      </div>

      <div className="flex items-center space-x-2 mt-4">
        <Checkbox id="terms" className="border-white" />
        <label className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Recuérdame
        </label>
      </div>

      <div className="mt-4 flex gap-1">
        <p className="text-white opacity-70">¿Todavía sin Darkoflix?</p>
        <Link href="/register" className="text-white">
          Suscríbete ya
        </Link>
      </div>

      <Terms />
    </div>
  );
}
