export default function Footer() {
  return (
    <footer className="w-full p-4 border-t border-gray-300 dark:border-b dark:border-gray-700 text-center mt-auto">
      <p>
        © {new Date().getFullYear()} Marche Tech. Todos os direitos reservados.
      </p>
    </footer>
  )
}
