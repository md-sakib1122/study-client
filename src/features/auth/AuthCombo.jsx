import { useState } from 'react'
import { motion, useAnimationControls, AnimatePresence, delay } from 'framer-motion'
import SignupButtonContainer from './SignupButtonContainer';
import LoginButtonContainer from './LoginButtonContainer';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';

function AuthCombo() {
  const controls1 = useAnimationControls();
  const controls2 = useAnimationControls();
  const [flip, setFlip] = useState(true);
  function hanldeClickBig() {
    flip ? (controls2.start('animate'), controls1.start('animate')) : (controls2.start('initial'), controls1.start('initial'))
    setFlip(!flip);
  }

  function hanldeClickSm() {
    setFlip(!flip);
  }

  const variants1 = {
    initial: {
      borderTopRightRadius: '30%',
      borderBottomRightRadius: '30%',
      borderTopLeftRadius: '0%',
      borderBottomLeftRadius: '0%',
      x: 0
    },

    animate: {
      x: 400,
      borderTopLeftRadius: '30%',
      borderBottomLeftRadius: '30%',
      borderTopRightRadius: '0%',
      borderBottomRightRadius: '0%',
    }
  }

  const variants2 = {
    initial: {
      x: 0
    },
    animate: {
      x: -400
    }
  }
  return (
    <div className='h-screen bg-slate-300 grid place-content-center '>
      <div className='flex lg:w-[800px] max-w-[800px] lg:h-[450px]  min-h-[450px] bg-white rounded-2xl overflow-hidden shadow-2xl'>
        <motion.div
          className='hidden md:grid lg:grid place-content-center z-40 flex-1'
          style={{
            backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)' // blue-500 to primary (indigo-500)
          }}
          variants={variants1}
          initial='initial'
          animate={controls1}
          transition={{ duration: 1 }}
        >
          {flip ? (
            <motion.div
              initial={{ x: -800 }}
              animate={{ x: [-800, 0] }}
              transition={{ duration: 1 }}
            >
              <SignupButtonContainer hanldeClick={hanldeClickBig} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ x: 800 }}
              animate={{ x: [800, 0] }}
              transition={{ duration: 1 }}
            >
              <LoginButtonContainer hanldeClick={hanldeClickBig} />
            </motion.div>
          )}
        </motion.div>

        <motion.div
          className='z-0 flex-1'
          variants={variants2}
          initial='initial'
          animate={controls2}
          transition={{ duration: 1 }}
        >
          <AnimatePresence mode='wait'>
            {
              (!flip) ? (
                <motion.div
                  className='h-full'
                  key={'register'}
                  exit={{ x: 50, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <SignUpForm hanldeClickSm={hanldeClickSm} />
                </motion.div>
              ) : (
                <motion.div
                  className='h-full'
                  key={'login'}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <LoginForm hanldeClickSm={hanldeClickSm} />
                </motion.div>
              )
            }
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

export default AuthCombo


