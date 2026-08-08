import type { ReactNode } from 'react';

interface NotesLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

const NotesLayout = ({
  children,
  modal,
}: NotesLayoutProps) => {
  return (
    <>
      {children}
      {modal}
    </>
  );
};

export default NotesLayout;