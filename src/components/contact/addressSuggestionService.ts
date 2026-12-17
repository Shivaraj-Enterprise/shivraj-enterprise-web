import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { readAddressSuggestions, type AddressSuggestion } from "@/lib/addressSuggestions";

export async function fetchAddressSuggestions(input: string, sessionToken: string): Promise<AddressSuggestion[]> {
  const { data, error } = await supabase.functions.invoke("factory-address-autocomplete", {
    body: { input: input.trim(), sessionToken },
  });
  if (error) {
    const details = error instanceof FunctionsHttpError ? await error.context.text() : error.message;
    console.error("Factory address suggestions failed:", details);
    throw new Error("Address suggestions are unavailable");
  }
  return readAddressSuggestions(data);
}
