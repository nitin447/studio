'use client';

import dynamic from 'next/dynamic';

const ThreeSceneNoSSR = dynamic(() => import('@/app/components/three-scene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent" />,
});

export default function AnimatedBackground() {
  return <ThreeSceneNoSSR />;
}
