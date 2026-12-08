import { useState, type FormEvent } from 'react'
import FormTextArea from '../form-fields/FormTextArea'
import FormSubmitButton from '../buttons/FormSubmitButton'
import { Button } from '../ui/button'
import { useUpdateMyProfile } from '@/hooks/useUsers'
import { toast } from 'sonner'

export default function AboutForm({
  setIsOpen,
  about,
  interests,
}: {
  setIsOpen: (value: boolean) => void
  about: string
  interests?: string
}) {
  const [formData, setFormData] = useState({
    about,
    interests: interests ?? '',
  })
  const { mutate: updateProfile, isPending } = useUpdateMyProfile()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = {
      overview: formData.about,
      ...(interests !== undefined ? { interests: formData.interests } : {}),
    }

    updateProfile(data, {
      onSuccess: () => {
        setIsOpen(false)
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-2 md:space-y-4">
      <FormTextArea
        name="about"
        label="About"
        value={formData.about}
        rows={6}
        required={interests === undefined}
        placeholder="Tell people a little about yourself"
        handleInputChange={handleInputChange}
        className="min-h-32 md:min-h-40 h-max text-sm md:text-base"
      />
      {interests !== undefined && (
        <FormTextArea
          name="interests"
          label="Interested in"
          value={formData.interests}
          rows={3}
          placeholder="What kinds of services, work, or connections interest you?"
          handleInputChange={handleInputChange}
          className="min-h-20 text-sm md:text-base"
        />
      )}
      <div className="ml-auto w-max flex items-center gap-2">
        <Button
          variant="destructive"
          className=""
          onClick={() => setIsOpen(false)}
          type="button"
        >
          Close
        </Button>
        <FormSubmitButton
          texting="updating"
          text="update"
          submitting={isPending}
          disabled={!formData.about.trim() && (interests === undefined || !formData.interests.trim())}
          className="capitalize w-20"
        />
      </div>
    </form>
  )
}
