const classic=[
  ['Drink 2 litres of liquid a day','Daily','Plan what you’ll drink through the day.','Have a drink with breakfast.','Put your bottle beside your school bag.','Plan drinks around school and training.','Pack a drink for the journey on match day.','Choose the cue that helped you most and keep it.'],
  ['Do 5 minutes of core work a day','Daily','Ask your coach which exercises to use.','Attach your five minutes to a regular part of your day.','Keep the movements controlled and use the version your coach gave you.','Pick a time that fits on a football day.','Make a plan for doing the same work away from home.','Tell your coach which exercise you can now do more confidently.'],
  ['Eat a palm-sized portion of protein with each meal','Daily','Look at where protein already fits in your usual meals.','Pick an option that works at breakfast.','Plan a lunch option you like.','Decide what works for dinner after late training.','Think ahead about meals on match day or when travelling.','Keep the options that fit your normal week.'],
  ['Do 3 deliberate workouts in the week','Weekly','Agree which three sessions count with your coach.','Give each session one thing to work on.','Log what you did and one thing you noticed.','Ask your coach how to fit sessions around matches.','If plans change, agree an adjustment with your coach.','Look back at what you practised and pick your next focus.'],
  ['Get 9 hours of sleep','Daily','Work back from the time you need to get up.','Pick one thing that helps you get ready for bed on time.','Plan your wind-down on a late training night.','Think ahead about a night before an early start.','Try to give yourself the same chance to sleep on busy days.','Keep the bedtime routine that works best for you.'],
  ['Have up to 4 treats in the week','Treats','Agree with your parent or coach what you’re counting.','Record the weekly total as you go.','Notice which choices you enjoy most.','Think about what your usual week looks like, including football days.','Account for a change of routine such as a party or a trip.','Review what was practical for you across the block.'],
  ['Switch off my phone or iPad 1 hour before sleep','Daily','Pick a place to leave your phone or iPad.','Set a reminder an hour before your planned bedtime.','Choose something to do after switching off.','Decide what your routine looks like after late training.','Use the same cue when you’re away from home.','Keep the reminder or charging spot that worked best.']
];

const habitTracks = {
  classic: {
    name:'StrengthLab Habit Ladder',
    intro:'Pick three of the seven StrengthLab habits. Use this week’s coaching cue, then log what you did.',
    link:['https://strengthlab.co.uk/programming#girls-football','Back to StrengthLab online coaching'],
    habits:classic
  },
  adults: {
    name:'Everyday adults',
    intro:'Build habits that fit around work, family and the training you already do. Pick three for this week.',
    link:['https://strengthlab.co.uk/coaching','Explore StrengthLab coaching'],
    habits:[
      ['Take a 10-minute walk',4,'Pick a route from your front door.','Go after lunch one day.','Try a walk as soon as you finish work.','Keep a short route for a busy day.','Invite someone to join you.','Choose the four slots you can keep next week.'],
      ['Do a planned strength session',2,'Decide when and where you’ll train.','Put both sessions in your calendar.','Set your kit out the night before.','Keep a shorter version for a busy day.','Note one thing you’re doing more comfortably.','Book the next two sessions before the week ends.'],
      ['Have a drink with lunch',5,'Put a glass or bottle where you eat.','Fill it while lunch is getting ready.','Take a bottle when you eat away from home.','Pair it with clearing your lunch away if you forget.','Try the same cue over the weekend.','Keep the cue that saves you having to remember.'],
      ['Include a protein food with lunch',4,'Pick something you already like.','Keep an easy option at home or at work.','Use leftovers for one lunch.','Decide what you’d buy if you’re eating out.','Make a short shopping list for the week.','Keep two lunches you’d happily make again.'],
      ['Start getting ready for bed at the time I chose',4,'Choose a realistic time around the next morning.','Set a reminder for the start of your routine.','Put the phone down before you begin.','Try a shorter routine after a late night out.','Notice which step makes it easier to get started.','Keep the routine that fits your week.'],
      ['Take five minutes to move after sitting',4,'Pick a time you’re usually at a desk or on the sofa.','Stand up and walk when a meeting finishes.','Try the same cue on a day away from work.','Put a reminder where you’ll see it.','Pick a quiet indoor route for a wet day.','Keep the cue you noticed without a reminder.'],
      ['Set out what I need for tomorrow’s activity',3,'Choose shoes, kit or anything you need to take.','Put it by the door after dinner.','Set out your kit before a busy morning.','If plans change, pick a new slot and prep for it.','Leave a second set of kit ready if that helps.','Pick the three evenings this made easiest.']
    ]
  },
  tennis: {
    name:'Youth tennis',
    intro:'Get ready for practice and tournaments. Pick three habits and use the cue for this week.',
    link:['https://www.tennissupermovers.com/programme','Explore Tennis SuperMovers'],
    habits:[
      ['Sort my tennis bag after I play',2,'Give rackets, balls and grips a place.','Take out rubbish and damp kit.','Check what needs replenishing.','Pack a spare grip and check your rackets.','Use a tournament checklist before you leave.','Make a quick routine for after the last match.'],
      ['Pack a drink for tennis',2,'Put your bottle next to your bag.','Fill it before you leave.','Check where you can refill it.','Pack it for an away match.','Plan for a long tournament day.','Keep the cue that got your bottle into the bag.'],
      ['Pack a snack for after tennis',2,'Pick an option with your parent or carer.','Pack it when you pack your shoes.','Try the same routine on a school day.','Plan when you’ll have it if you finish late.','Pack for travel between matches.','Keep the option that fitted your day.'],
      ['Complete a planned tennis fitness session',2,'Agree two sessions with your coach.','Put them beside court sessions in your calendar.','Choose one movement you want to practise.','Agree a shorter session in a busy week.','Check how the sessions fit around a tournament.','Tell your coach what you’d practise next.'],
      ['Pick one movement focus before I go on court',2,'Choose an action you can see, such as recovering after a wide ball.','Say your cue in a few words.','Check for it in a practice point.','Use the cue when the rally gets quicker.','Try it in a match warm-up.','Tell your coach when the cue helped.'],
      ['Write down one thing I learned after tennis',2,'Write one sentence before leaving.','Name the movement or decision you noticed.','Write down when it worked.','Pick a situation you’d like to practise again.','Share one example with your coach.','Use your notes to choose your next focus.'],
      ['Start my bedtime routine at the time I planned',4,'Work back from when you need to get up.','Set a reminder on a normal school night.','Leave time to put your phone away.','Plan a shorter routine after late court time.','Think ahead before an early match.','Keep the routine you can do away from home.']
    ]
  },
  football: {
    name:'Youth football',
    intro:'Build habits around club training and match day. Pick three that fit your week.',
    link:['https://strengthlab.co.uk/programming#girls-football','Explore StrengthLab online football coaching'],
    habits:[
      ['Check and pack my football kit the night before',2,'Check the time, venue and surface.','Put boots and shin pads by the door.','Take out damp kit before repacking.','Pack for an away fixture.','Check what you need if the venue changes.','Keep the checklist that made leaving easier.'],
      ['Upload my GPS session or note the session I played',2,'Use your club’s usual GPS system if you have one. Otherwise note the session and how long you played.','Do it when you take your boots off.','Check that the right session and date are recorded.','Include the match if your club asks for it.','If the device fails, write a session note.','Check your week is complete before speaking to your coach.'],
      ['Pack food for after football',2,'Pick something you can take with you.','Put it alongside your boots before you leave.','Try it on a late training night.','Plan around the journey home.','Plan food for an away fixture.','Keep the routine that fitted your football week.'],
      ['Bring a filled bottle to football',2,'Put the bottle next to your kit.','Fill it before walking out the door.','Find out where you can refill it.','Remember it if you go straight from school.','Plan drinks for a longer match day.','Choose the reminder that worked best.'],
      ['Complete a planned strength session',2,'Agree two sessions with your coach.','Fit them around club training and matches.','Record what you did in your usual training app.','Ask about a shorter option if fixtures pile up.','Tell your coach when a match moves.','Review what you managed and agree the next week.'],
      ['Write one thing to practise after football',2,'Pick an action you noticed in training.','Write the situation where it happened.','Think about what you saw before the action.','Take one cue into the next warm-up.','Check what happened when you tried it in a game.','Share one example with your coach.'],
      ['Start my bedtime routine at the time I planned',4,'Work back from your school alarm.','Pick a time to put your phone away.','Set out kit before you start winding down.','Plan for getting home late from training.','Think ahead before an early kick-off.','Keep the routine that worked on both kinds of day.']
    ]
  }
};
