import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";

export default function MediaPreview({ exercise }) {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="aspect-video bg-slate-900">
        {exercise.videoUrl ? (
          <iframe
            src={exercise.videoUrl}
            title={`${exercise.name} demonstration video`}
            className="h-full w-full"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
            <Icon name="videocam_off" className="text-4xl" />
            <span className="text-xs">No demo video yet</span>
          </div>
        )}
      </div>
    </Card>
  );
}
