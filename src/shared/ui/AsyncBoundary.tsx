import { ReactNode, Suspense } from 'react';
import { Spin } from 'antd';

export const AsyncBoundary = ({ children }: { children: ReactNode }) => {
  return <Suspense fallback={<Spin style={{ display: 'block', margin: '40px auto' }} />}>{children}</Suspense>;
};









