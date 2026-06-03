"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Switch } from "@/shared/components/ui/switch";
import { Button } from "@/shared/components/ui/button";
import { CompanyCreateInput } from "../types";
import { InfoTooltip } from "@/features/finops/components/InfoTooltip";
import { Loader2 } from "lucide-react";

const companySchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  logo: z.string().url("URL invalide").or(z.literal("")).optional(),
  website: z.string().url("URL invalide").or(z.literal("")).optional(),
  is_active: z.boolean().default(true),
});

type CompanyFormValues = z.infer<typeof companySchema>;

interface CompanyFormProps {
  initialValues?: Partial<CompanyFormValues>;
  onSubmit: (values: CompanyFormValues) => void;
  isLoading?: boolean;
}

export function CompanyForm({ initialValues, onSubmit, isLoading }: CompanyFormProps) {
  const form = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: initialValues?.name || "",
      description: initialValues?.description || "",
      logo: initialValues?.logo || "",
      website: initialValues?.website || "",
      is_active: initialValues?.is_active ?? true,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center gap-2">
                  <FormLabel>Nom de l&apos;entreprise</FormLabel>
                  <InfoTooltip content="Représente le nom commercial ou légal affiché partout sur le site. Si le nom change, assurez-vous de mettre à jour le site web également. Contactez le support si vous ne pouvez pas modifier un nom protégé." />
                </div>
                <FormControl>
                  <Input placeholder="Acme Corp" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="is_active"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-muted/30">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <FormLabel className="text-base">Statut Actif</FormLabel>
                    <InfoTooltip content="Définit la visibilité publique de cette fiche entreprise. Une fiche inactive cache toutes les offres liées. Désactivez temporairement si des informations sont obsolètes ou en cours de vérification." />
                  </div>
                  <FormDescription>Activer ou désactiver l&apos;accès</FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="logo"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center gap-2">
                  <FormLabel>Logo (URL)</FormLabel>
                  <InfoTooltip content="Lien direct vers l'image de marque (format carré recommandé). Si l'image ne s'affiche pas, vérifiez que l'URL est publique et en HTTPS. Remplacez le lien si le logo est flou ou expiré." />
                </div>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center gap-2">
                  <FormLabel>Site Web (URL)</FormLabel>
                  <InfoTooltip content="L'adresse URL principale pour rediriger les candidats. Un lien mort dégrade le score de santé du référentiel. Vérifiez la validité du domaine si une erreur 404 est signalée." />
                </div>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <FormLabel>Description</FormLabel>
                <InfoTooltip content="Court texte de présentation pour aider au matching et à la recherche. Une description vide réduit le taux de conversion des offres. Complétez ce champ à partir du site officiel si manquant." />
              </div>
              <FormControl>
                <Textarea 
                  placeholder="Décrivez l'entreprise en quelques mots..." 
                  className="min-h-[100px] resize-none" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto min-w-[140px]">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              "Enregistrer"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
