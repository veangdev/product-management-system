import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "@/components/ui/label";

export function ProductFormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background rounded-lg p-6 shadow-sm">
      <h2 className="text-foreground text-lg font-medium mb-4 leading-7">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

type FormFieldProps = {
  id: string;
  label: string;
  value?: string; 
  placeholder?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  as?: "input" | "textarea";
  prefix?: string;
  error?: string; 
};

export function ProductFormFormField({
  id,
  label,
  value,
  placeholder,
  onChange,
  as = "input",
  prefix,
  error,
  ...rest
}: FormFieldProps) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="text-gray-300 mb-2 block text-sm font-medium"
      >
        {label}
      </Label>

      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {prefix}
          </span>
        )}

        {as === "textarea" ? (
          <Textarea
            id={id}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            className={`h-32 bg-gray-25 border rounded-lg ${
              error
                ? "border-destructive focus:ring-destructive"
                : "border-gray-100"
            }`}
            {...rest}
          />
        ) : (
          <Input
            id={id}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            className={`h-10 bg-gray-25 border rounded-lg ${
              prefix ? "pl-8" : ""
            } ${
              error
                ? "border-destructive focus:ring-destructive"
                : "border-gray-100"
            }`}
            {...rest}
          />
        )}
      </div>
      {error && <p className="text-destructive text-sm mt-1">{error}</p>}
    </div>
  );
}
