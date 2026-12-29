import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog'
import { Edit2 } from 'lucide-react'
import AboutForm from '../form/AboutForm'

export default function AboutDialog({ about, interests, section = 'About' }: { about: string | undefined; interests?: string; section?: 'About' | 'Interests' }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <button type="button" aria-label={`Edit ${section.toLowerCase()}`} className="inline-flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
          <Edit2 strokeWidth={2} className="w-5 h-5 md:w-6 md:h-6" />
          <span className="sr-only">Edit {section.toLowerCase()}</span>
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader className="text-center">
          <AlertDialogTitle>Edit About and Interests</AlertDialogTitle>
          <AlertDialogDescription>
            Let people know what you're about
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AboutForm setIsOpen={setIsOpen} about={about ?? ''} interests={interests} />
      </AlertDialogContent>
    </AlertDialog>
  )
}
