"use client";
import { Button } from "@/components/ui/button";
import { ProfilesProps } from "./Profiles.type";
import { AddProfile } from "./AddProfile";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useCurrentNetflixUser } from "@/hooks/use-current-user";
import { UserNetflix } from "@prisma/client";

export function Profiles(props: ProfilesProps) {
  const { users } = props;
  const { changeCurrentUser, currentUser } = useCurrentNetflixUser();
  const [manageProfiles, setManageProfiles] = useState(false);
  const router = useRouter();

  const onClickUser = (user: UserNetflix) => {
    changeCurrentUser(user);
    router.push("/");
  };

  const deleteUser = async (userNetflixId: string) => {
    try {
      await axios.delete("/api/userNetflix", { data: { userNetflixId } });
      setManageProfiles(false);
      router.refresh();
    } catch (error) {
      console.log(error);
      toast.error("Error al eliminar el perfil");
    }
  };

  return (
    <div>
      <div className="flex gap-7">
        {users.map((user) => (
          <div key={user.id} className="text-center relative">
            {" "}
            {/* El padre ya no tiene el onClick */}
            {/* CAPA 1: Imagen y Click para entrar (Solo si no estamos editando) */}
            <div
              className="cursor-pointer"
              onClick={() => !manageProfiles && onClickUser(user)}
            >
              <Image
                src={user.avatarUrl || ""}
                alt={`Profile Image ${user.profileName}`}
                width={140}
                height={140}
                className={cn(
                  manageProfiles ? "blur-md" : "",
                  "aspect-square object-cover",
                  "border-transparent hover:border-2 hover:border-white rounded-md transition-all",
                )}
              />
              <p className="mt-2 text-gray-500 uppercase text-lg">
                {user.profileName}
              </p>
            </div>
            {/* CAPA 2: Botón de Borrar (Solo visible en modo manageProfiles) */}
            {manageProfiles && (
              <div className="absolute inset-0 top-0 flex items-center justify-center z-30">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button className="bg-white rounded-full hover:bg-red-100 p-2 shadow-lg transition-transform hover:scale-110">
                      <Trash2 className="w-6 h-6 text-red-500" />
                    </button>
                  </AlertDialogTrigger>

                  <AlertDialogContent className="bg-zinc-900 border-zinc-800">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-white">
                        ¿Seguro que quieres eliminar este perfil?
                      </AlertDialogTitle>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="bg-zinc-800 text-white border-none hover:bg-zinc-700">
                        Volver
                      </AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-red-600 text-white hover:bg-red-700 border-none"
                        onClick={() => deleteUser(user.id)}
                      >
                        Eliminar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </div>
        ))}

        <AddProfile />
      </div>

      <div className="mt-16 flex items-center justify-center">
        <Button
          variant="outline"
          size="lg"
          className="text-gray-500 border-gray-500"
          onClick={() => setManageProfiles(!manageProfiles)}
        >
          Administrar perfiles
        </Button>
      </div>
    </div>
  );
}
