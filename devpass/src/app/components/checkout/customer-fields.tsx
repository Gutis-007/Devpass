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
        autoComplete="off"
        maxLength={100}
        placeholder="Ex. Ana Souza"
        required
        error={errors.name}
      />
      <Input
        id="customer-email"
        name="email"
        label="E-mail"
        type="email"
        autoComplete="off"
        maxLength={254}
        placeholder="Ex. ana@example.com"
        required
        error={errors.email}
      />
    </fieldset>
  );
}
