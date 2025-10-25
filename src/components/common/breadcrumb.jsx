import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

const Breadcrumb = ({ pageName, paths = [] }) => {
  const navigate = useNavigate()
  return (
    <div className='flex gap-2 justify-cente items-center'>
      {pageName?.icon && (
        <Link onClick={()=>navigate(-1)}>
          <Button className='bg-cyellow' size={`icon`}>
            <ArrowLeft />
          </Button>
        </Link>
      )}
      <div className='flex flex-col'>
        {pageName?.title && (
          <h2 className='font-medium'>{pageName?.title}</h2>
        )}
        <nav className='text-sm py-1 -mt-1'>
          {paths.map((item, index) => {
            const isLast = index === paths.length - 1
            return (
              <span key={index} className='inline-flex items-center'>
                {!isLast ? (
                  <Link
                    to={item.path}
                    className='text-muted-foreground hover:text-cyellow transition duration-200'
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span className='text-cyellow'>
                    {item.name}
                  </span>
                )}
                {!isLast && <span className='mx-2 text-muted-foreground'>{'>'}</span>}
              </span>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default Breadcrumb
