import { useFormContext, useFieldContext } from '#/hooks/form-context';
import { Button } from './ui/button';
import { useStore } from '@tanstack/react-form';
import { Label } from './ui/label';
import { Input } from './ui/input';

export function SubmitButton({ label }: { label: string }) {
  const form = useFormContext();
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          type='submit'
          disabled={isSubmitting}
          variant='default'
          size='default'
        >
          {label}
        </Button>
      )}
    </form.Subscribe>
  );
}

function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>;
}) {
  return (
    <>
      {errors.map((error) => (
        <div
          key={typeof error === 'string' ? error : error.message}
          className='mt-1 text-sm font-semibold text-red-600'
        >
          {typeof error === 'string' ? error : error.message}
        </div>
      ))}
    </>
  );
}

export function TextField({
  label,
  placeholder,
  id,
  type,
  required = true,
}: {
  label: string;
  placeholder?: string;
  id: string;
  type: string;
  required?: boolean;
}) {
  const field = useFieldContext<string>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  return (
    <div>
      <Label htmlFor={id} className='mb-2 text-sm font-semibold text-sea-ink'>
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={field.state.value}
        placeholder={placeholder}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        required={required}
      />
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  );
}
