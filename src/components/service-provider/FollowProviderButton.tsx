import { Button } from '@/components/ui/button'

export default function FollowProviderButton() {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled
      title="Following will be enabled when the follow API is available."
      className="shrink-0 rounded-full border-gray-400 px-5 text-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      + Follow
    </Button>
  )
}
