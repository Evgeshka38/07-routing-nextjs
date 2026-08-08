import type { ReactNode } from 'react';
import css from "./LayoutNotes.module.css"

interface NotesFilterLayoutProps {
  sidebar: ReactNode;
  notes: ReactNode;
}

const NotesFilterLayout = ({
  sidebar,
  notes,
}: NotesFilterLayoutProps) => {
  return (
    <main>
      {sidebar}
      {notes}
    </main>
  );
};

export default NotesFilterLayout;