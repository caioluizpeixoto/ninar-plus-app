"use client";

import { useBabyData } from "@/contexts/baby-data-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "./ui/skeleton";
import { Baby, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function ProfileSwitcher() {
  const { profiles, activeProfile, setActiveProfileId, isLoaded } = useBabyData();
  const router = useRouter();

  const handleValueChange = (value: string) => {
    if (value === 'add-new') {
      router.push('/profiles');
    } else {
      setActiveProfileId(value);
    }
  };

  if (!isLoaded) {
    return <Skeleton className="h-10 w-full" />;
  }

  if (profiles.length === 0) {
    return (
        <div className="text-sm text-center text-muted-foreground p-2">
            Nenhum perfil.
        </div>
    )
  }

  return (
    <Select value={activeProfile?.id || ''} onValueChange={handleValueChange}>
      <SelectTrigger className="w-full">
        <div className="flex items-center gap-2">
            <Baby className="h-4 w-4" />
            <SelectValue placeholder="Selecione um perfil" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {profiles.map((profile) => (
          <SelectItem key={profile.id} value={profile.id}>
            {profile.name}
          </SelectItem>
        ))}
        <SelectItem value="add-new" className="text-primary">
            <div className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4" />
                <span>Adicionar novo perfil</span>
            </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
