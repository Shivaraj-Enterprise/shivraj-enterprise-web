import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";

const FactoryAddressField = ({ form }: { form: UseFormReturn<any> }) => (
  <FormField
    control={form.control}
    name="factoryAddress"
    render={({ field }) => (
      <FormItem>
        <FormLabel className="text-sm font-medium text-gray-700">
          Factory Address <span className="text-xs font-normal">(optional)</span>
        </FormLabel>
        <FormControl>
          <Input
            placeholder="Plot no., estate or GIDC phase, town"
            autoComplete="street-address"
            maxLength={200}
            {...field}
            className="w-full focus:ring-2 focus:ring-shivraj-500 focus:border-shivraj-500"
          />
        </FormControl>
        <FormDescription className="text-xs text-gray-500">Where the workers are needed, so we can plan the right team for your site.</FormDescription>
        <FormMessage />
      </FormItem>
    )}
  />
);

export default FactoryAddressField;
