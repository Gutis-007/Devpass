import { Input } from "../ui/input";

export function CustomerFields({
  errors = {},
  disabled = false,
}: {
  errors?: { name?: string; email?: string };
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled} className="grid min-w-0 gap-4">
      <legend className="mb-4 font-display text-headline-sm">
        Identificação
      </legend>
      <Input
        id="customer-name"
        name="name"
        label="Nome completo"
        autoComplete="name"
        required
        error={errors.name}
      />
      <Input
        id="customer-email"
        name="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        required
        error={errors.email}
      />
    </fieldset>
  );
}
