import { motion } from "framer-motion";

const FormContact = ({ onSubmit }: { onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void }) => {
  return (
    <form className="flex flex-col gap-4 px-4 py-3" onSubmit={(e) => {
      onSubmit(e);
    }}>
      <div className="text-sm text-[#f5f5f0]/50 flex flex-row gap-1">
        <input
          type="text"
          placeholder="Nome"
          required
          className="w-full rounded-md border border-[#333]/25 bg-[#141414] px-3 py-2 text-sm text-textPrimary placeholder:text-[#f5f5f0]/50 focus:outline-none focus:ring-2 focus:ring-[#f5f5f0]/50 focus:ring-offset-2 focus:ring-offset-[#141414]"
          />
        <input
          type="email"
          placeholder="Email"
          required
          className="w-full rounded-md border border-[#333]/25 bg-[#141414] px-3 py-2 text-sm text-textPrimary placeholder:text-[#f5f5f0]/50 focus:outline-none focus:ring-2 focus:ring-[#f5f5f0]/50 focus:ring-offset-2 focus:ring-offset-[#141414]"
          />
      </div>
      <textarea
        placeholder="Mensagem"
        required
        className="w-full rounded-md border border-[#333]/25 bg-[#141414] px-3 py-2 text-sm text-textPrimary placeholder:text-[#f5f5f0]/50 focus:outline-none focus:ring-2 focus:ring-[#f5f5f0]/50 focus:ring-offset-2 focus:ring-offset-[#141414]"
      />
      <button
        type="submit"
        className="cursor-pointer font-geistMono rounded-md bg-[#f5f5f0] px-4 py-2 text-sm font-medium text-[#141414] hover:bg-[#e0e0e0] focus:outline-none focus:ring-2 focus:ring-[#f5f5f0]/50 focus:ring-offset-2 focus:ring-offset-[#141414]"
      >
        Enviar
      </button>
    </form>
  )
}


export function ContactCard({ onClose, onSubmit }: { onClose: () => void; onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0}}
      transition={{ duration: 0.1, ease: "linear" }}
      role="dialog"
      className="fixed z-50 grid gap-4 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:max-w-lg left-6 bottom-6 right-auto top-auto w-full max-w-75 translate-x-0 translate-y-0 rounded-lg border border-[#333]/25 bg-[#141414] p-0 shadow-none ring-1 ring-[#333]/20 sm:left-8 sm:bottom-8"
      tabIndex={-1}
      >
        <div className="border-b border-[#262626]/40 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 data-slot="dialog-title" className="text-md font-medium leading-tight text-[#f5f5f0]">
              Tem uma ideia? Entre em contato!
            </h2>
          </div>
        </div>

        <FormContact onSubmit={(e) => onSubmit(e)} />

        <button
          type="button"
          data-slot="dialog-close"
          className="rounded-xs cursor-pointer focus:outline-hidden absolute right-4 top-4 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&amp;_svg:not([className*='size-'])]:size-4 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 cursor-poiter" onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
          <span className="sr-only">
            Fechar
          </span>
        </button>
    </motion.div>
  );
}