type LoadingSkeletonProps = {
  width?: number;
  height?: number;
};

export function LoadingSkeleton({ width = 90, height = 16 }: LoadingSkeletonProps) {
  return <span className="cc-skeleton" style={{ width, height }} />;
}
