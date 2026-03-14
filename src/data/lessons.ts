import { Lesson } from '../types'

export const lessons: Lesson[] = [
  {
    id: 'lesson-1',
    sequenceNumber: 1,
    title: 'The Home Row',
    description: 'Learn the foundation of touch typing. These eight keys are where your fingers rest. Keep them here when you are not typing other keys.',
    stage: 'home_row',
    targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'],
    targetWpm: 15,
    targetAccuracy: 85,
    content:
      'aaa sss ddd fff jjj kkk lll ;;; ' +
      'as as df df jk jk ls ls ' +
      'add ask fall sad flask lad lass ' +
      'all fall glad flask sad lass add ask ' +
      'a sad lass; a glad lad; fall all; ask a lass',
  },
  {
    id: 'lesson-2',
    sequenceNumber: 2,
    title: 'F and J — Your Index Fingers',
    description: 'F and J have small bumps so you can find them without looking. Your left index finger owns F, your right index finger owns J.',
    stage: 'home_row',
    targetKeys: ['f', 'j'],
    targetWpm: 18,
    targetAccuracy: 87,
    content:
      'ff jj ff jj ff jj ' +
      'fj fj jf jf fj fj ' +
      'fff jjj fff jjj ' +
      'fjf jfj fjf jfj ' +
      'ff jj fj jf ff jj fj jf ' +
      'fjjf ffjj jffj jjff',
  },
  {
    id: 'lesson-3',
    sequenceNumber: 3,
    title: 'D and K — Middle Fingers',
    description: 'Your left middle finger reaches D, your right middle finger reaches K. Keep your index fingers on F and J as anchors.',
    stage: 'home_row',
    targetKeys: ['d', 'k'],
    targetWpm: 18,
    targetAccuracy: 87,
    content:
      'dd kk dd kk dd kk ' +
      'dk kd dk kd dk kd ' +
      'ddd kkk ddd kkk ' +
      'dkd kdk dkd kdk ' +
      'df jk df jk as dk ' +
      'dad ask lads dads flask ' +
      'sad lad; glad dad; ask a lad',
  },
  {
    id: 'lesson-4',
    sequenceNumber: 4,
    title: 'Full Home Row Words',
    description: 'Put it all together. Type real words using only the home row keys. Focus on keeping your wrists relaxed and your eyes on the screen.',
    stage: 'home_row',
    targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'],
    targetWpm: 20,
    targetAccuracy: 88,
    content:
      'ask sad fall lad lass flask glad all ' +
      'adds dads fads lads alls alas salad ' +
      'a sad dad; a glad lass; ask all lads ' +
      'fall all; salad flask; glad lads ask ' +
      'dads fall; lads ask; all flags fall; a glad lad adds all',
  },
  {
    id: 'lesson-5',
    sequenceNumber: 5,
    title: 'E and I — Top Row Begins',
    description: 'E and I are your first top-row keys. Stretch your left middle finger up for E, right middle finger up for I. Return to home row after each reach.',
    stage: 'top_row',
    targetKeys: ['e', 'i'],
    targetWpm: 20,
    targetAccuracy: 88,
    content:
      'ee ii ee ii ee ii ' +
      'ei ie ei ie ' +
      'if is aid idea side ' +
      'file safe sail fail aside ' +
      'feed seed dial idea side ' +
      'if a lass asks; a lad failed; ideas fail; side is ideal; safe aide',
  },
  {
    id: 'lesson-6',
    sequenceNumber: 6,
    title: 'Common Words — Full Practice',
    description: 'Use everything you have learned. Type common English words at a steady pace. Accuracy over speed — slow down if you are making mistakes.',
    stage: 'full_keyboard',
    targetKeys: ['a', 's', 'd', 'e', 'f', 'i', 'j', 'k', 'l'],
    targetWpm: 22,
    targetAccuracy: 90,
    content:
      'if is as said idea side safe file sail fail ' +
      'asked liked faded sailed failed sides ideas ' +
      'a safe idea; a failed sail; file all ideas ' +
      'ask if a side is safe; a lad said a lass failed ' +
      'like a salad; side ideas fade; safe files last; all lads sailed; ideas died; fail safe',
  },
]
