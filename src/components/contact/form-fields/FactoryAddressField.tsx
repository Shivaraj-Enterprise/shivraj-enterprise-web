import { useEffect, useId, useRef, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import type { ControllerRenderProps, UseFormReturn } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  ADDRESS_SUGGESTION_DEBOUNCE_MS,
  createAddressSessionToken,
  shouldSearchAddresses,
  type AddressSuggestion,
} from "@/lib/addressSuggestions";
import { fetchAddressSuggestions } from "../addressSuggestionService";

const FactoryAddressInput = ({ field }: { field: ControllerRenderProps<any, "factoryAddress"> }) => {
  const listId = useId();
  const sessionToken = useRef<string | null>(null);
  const latestRequest = useRef(0);
  const selectedAddress = useRef<string | null>(null);
  const isFocused = useRef(false);
  const [focusVersion, setFocusVersion] = useState(0);
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const query = field.value ?? "";

  // Debounce typing, ignore stale responses and never reopen the list after selection or blur.
  useEffect(() => {
    if (!isFocused.current || query === selectedAddress.current) return;
    if (!shouldSearchAddresses(query)) {
      latestRequest.current += 1;
      sessionToken.current = null;
      setSuggestions([]);
      setIsOpen(false);
      setIsLoading(false);
      setHasError(false);
      return;
    }

    sessionToken.current ??= createAddressSessionToken();
    const request = ++latestRequest.current;
    let active = true;
    setIsLoading(true);
    setHasError(false);
    setIsOpen(true);
    const timer = window.setTimeout(() => {
      fetchAddressSuggestions(query, sessionToken.current!)
        .then((results) => {
          if (!active || request !== latestRequest.current || !isFocused.current) return;
          setSuggestions(results);
          setActiveIndex(-1);
          setIsLoading(false);
          setIsOpen(true);
        })
        .catch(() => {
          if (!active || request !== latestRequest.current || !isFocused.current) return;
          setSuggestions([]);
          setIsLoading(false);
          setHasError(true);
          setIsOpen(true);
        });
    }, ADDRESS_SUGGESTION_DEBOUNCE_MS);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query, focusVersion]);

  const chooseSuggestion = (suggestion: AddressSuggestion) => {
    latestRequest.current += 1;
    selectedAddress.current = suggestion.text;
    sessionToken.current = null; // Retire this Google session; further typing starts a new one.
    setSuggestions([]);
    setIsOpen(false);
    setIsLoading(false);
    setHasError(false);
    setActiveIndex(-1);
    field.onChange(suggestion.text);
  };

  return (
    <FormItem>
      <FormLabel className="text-sm font-medium text-gray-700">
        Factory Address <span className="text-xs font-normal">(optional)</span>
      </FormLabel>
      <div className="relative">
        <FormControl>
          <Input
            placeholder="Start typing your plot, estate, GIDC or town"
            autoComplete="off"
            maxLength={200}
            {...field}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
            onFocus={() => {
              isFocused.current = true;
              setFocusVersion((version) => version + 1);
              if (suggestions.length > 0) setIsOpen(true);
            }}
            onChange={(event) => {
              selectedAddress.current = null;
              field.onChange(event);
            }}
            onBlur={() => {
              isFocused.current = false;
              latestRequest.current += 1;
              setIsOpen(false);
              setIsLoading(false);
              field.onBlur();
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false);
                setActiveIndex(-1);
                return;
              }
              if (!isOpen || suggestions.length === 0) return;
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((index) => (index + 1) % suggestions.length);
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1));
              } else if (event.key === "Enter" && activeIndex >= 0) {
                event.preventDefault();
                chooseSuggestion(suggestions[activeIndex]);
              }
            }}
            className="w-full focus:ring-2 focus:ring-shivraj-500 focus:border-shivraj-500"
          />
        </FormControl>
        {isLoading && (
          <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin text-shivraj-500" aria-label="Finding addresses" />
        )}
        {isOpen && shouldSearchAddresses(query) && (
          <div className="absolute left-0 right-0 top-[calc(100%+0.375rem)] z-30 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">
            {suggestions.length > 0 ? (
              <ul id={listId} role="listbox" aria-label="Factory address suggestions" className="max-h-64 overflow-y-auto py-1">
                {suggestions.map((suggestion, index) => (
                  <li key={suggestion.placeId}>
                    <button
                      id={`${listId}-${index}`}
                      type="button"
                      role="option"
                      aria-selected={activeIndex === index}
                      className={`flex w-full items-start gap-2 px-3 py-2.5 text-left text-sm text-gray-700 ${activeIndex === index ? "bg-shivraj-50" : "hover:bg-shivraj-50"}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => chooseSuggestion(suggestion)}
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-shivraj-600" aria-hidden="true" />
                      <span>{suggestion.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p role="status" className="px-3 py-3 text-sm text-gray-600">
                {isLoading ? "Finding matching addresses…" : hasError
                  ? "Suggestions are unavailable. You can still type the full address."
                  : "No matching addresses. Keep typing or enter the full address yourself."}
              </p>
            )}
          </div>
        )}
      </div>
      <FormDescription className="text-xs text-gray-500">
        Where the workers are needed, so we can plan the right team for your site. Suggestions are provided by Google; you can also type the full address.
      </FormDescription>
      <FormMessage />
    </FormItem>
  );
};

const FactoryAddressField = ({ form }: { form: UseFormReturn<any> }) => (
  <FormField
    control={form.control}
    name="factoryAddress"
    render={({ field }) => <FactoryAddressInput field={field} />}
  />
);

export default FactoryAddressField;
