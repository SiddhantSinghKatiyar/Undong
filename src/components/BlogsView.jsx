import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft, Image } from 'lucide-react';
import blogBanner from '../assets/blog.jpeg';
import blogsImgFallback from '../assets/blogs.jpeg';
import coachClipboardImg from '../assets/coach_clipboard.png';

// Fallbacks for missing assets
const blogRecoveryImg = blogsImgFallback;
const blogNutritionImg = blogBanner;
const blogSpeedImg = blogsImgFallback;
const blogScoutingImg = blogBanner;
const runnerAthleteImg = blogsImgFallback;
const schoolSportsImg = blogBanner;
const newsletterAthleteImg = coachClipboardImg;
const runningImg = blogBanner;


const BLOG_ARTICLES = [
  {
    id: 1,
    title: "Why India Needs a School Sports Revolution",
    category: "Revolution",
    readTime: "6 min read",
    views: "1.8k views",
    tag: "Trending",
    image: blogRecoveryImg,
    description: "India possesses one of the largest youth populations in the world, yet its sporting potential remains largely untapped. Learn why a sports revolution is necessary.",
    content: "India possesses one of the largest youth populations in the world, yet its sporting potential remains largely untapped. While academics have traditionally dominated the education system, the importance of school sports development is becoming increasingly evident. A strong sports ecosystem not only creates future champions but also develops healthier, more confident, and resilient individuals. As global sporting standards continue to rise, India needs a school sports revolution that prioritizes youth athlete development, sports science, and performance tracking from an early age.\n\nFor decades, sports have been viewed as extracurricular activities rather than an integral part of education. Many schools still lack proper infrastructure, qualified coaches, and access to sports technology. As a result, talented students often fail to receive the opportunities and support required to reach their full potential. A shift in mindset is necessary to establish sports as an essential pillar of holistic development rather than a secondary activity.\n\nSchool sports play a crucial role in shaping young minds and bodies. Students who actively participate in sports often develop stronger leadership skills, improved discipline, and better emotional well-being. Research has consistently shown that physical activity contributes to enhanced concentration, reduced stress, and improved academic performance. By integrating sports into the education system, schools can create environments that support both intellectual and physical growth.\n\nDespite India's immense talent pool, several challenges continue to hinder the growth of school sports development:\n\n- Limited access to quality sports infrastructure.\n- Lack of athlete performance tracking and analytics.\n- Insufficient awareness of sports science and nutrition.\n- Short-term focus on competition rather than development.\n- Lack of structured long-term athlete development programs.\n- Minimal use of sports technology in schools.\n- Shortage of qualified coaches and support staff.\n- Limited exposure to competitive opportunities.\n\nTo compete with leading sporting nations, India must adopt a more scientific and structured approach to athlete development. Long-term athlete development focuses on nurturing physical, technical, mental, and emotional abilities over several years rather than emphasizing immediate success. This approach reduces burnout, prevents injuries, and ensures sustainable athlete growth.\n\nSports science has become a game changer in modern sports performance. Strength and conditioning programs, sports nutrition, recovery management, and performance analytics are now essential components of elite athlete development. Schools that embrace these principles can provide young athletes with the tools needed to maximize their potential and perform consistently.\n\nOne of the biggest transformations in modern sports has come through technology. Athlete performance tracking systems, wearable devices, GPS monitoring, and video analysis platforms allow coaches to collect data and make evidence-based decisions. Performance analytics provide insights into speed, endurance, workload, and recovery, helping athletes improve efficiently while reducing injury risks. Integrating sports technology into schools can bridge the gap between grassroots participation and elite performance.\n\nThe benefits of investing in school sports extend far beyond producing professional athletes. Participation in sports helps students develop qualities that are essential for success in every field. These include:\n\n- Leadership and teamwork.\n- Discipline and responsibility.\n- Confidence and self-belief.\n- Communication and problem-solving skills.\n- Time management and resilience.\n- Physical fitness and mental well-being.\n- Adaptability and emotional intelligence.\n- Lifelong healthy habits.\n\nCountries that dominate international sports understand the importance of building strong grassroots programs. Their success is not accidental but the result of systematic investment in youth athlete development and school sports ecosystems. India has the resources and talent to achieve similar success, but it requires collaboration between schools, coaches, parents, and policymakers.\n\nEducational institutions must move beyond the traditional notion that sports and academics compete with one another. In reality, both complement each other and contribute to holistic development. Schools that encourage physical activity and structured sports programs create students who are not only academically capable but also mentally strong, physically fit, and socially confident.\n\nThe future of Indian sports begins in classrooms and playgrounds. By investing in sports infrastructure, embracing sports science, and integrating athlete performance tracking into schools, India can build a strong foundation for sustainable sporting success. A school sports revolution is not merely about winning medals—it is about empowering young individuals, promoting healthier lifestyles, and creating future leaders who excel both on and off the field.\n\nThe time has come to redefine the role of sports in education. By making school sports development a national priority, India can unlock its immense athletic potential and create a culture where every child has the opportunity to dream, compete, and succeed."
  },
  {
    id: 2,
    title: "The Complete Athlete Development Model",
    category: "Development",
    readTime: "7 min read",
    views: "1.4k views",
    tag: "Essential",
    image: blogNutritionImg,
    description: "Building elite athletes requires a structured approach focusing on physical performance, mental resilience, nutrition, recovery, and continuous improvement.",
    content: "In today's competitive sports landscape, talent alone is not enough to guarantee success. Building elite athletes requires a structured approach that focuses on physical performance, mental resilience, nutrition, recovery, and continuous improvement. This is where the Complete Athlete Development Model plays a crucial role. By combining sports science, athlete performance tracking, and long-term athlete development principles, coaches and schools can help young athletes unlock their full potential.\n\nModern athlete development goes beyond simply winning matches or achieving short-term results. The goal is to create well-rounded individuals who possess the physical abilities, mental toughness, and life skills required for sustained success. Countries with successful sports ecosystems invest heavily in youth athlete development because they understand that champions are developed over time, not discovered overnight.\n\nPhysical development forms the foundation of every successful athlete. Strength and conditioning programs help improve speed, endurance, power, flexibility, and mobility. Young athletes need age-appropriate training that enhances overall athleticism while reducing the risk of injuries. A strong physical foundation enables athletes to adapt to increasing demands and perform consistently at higher levels.\n\nTechnical development is equally important in the athlete development process. Whether it is football, cricket, basketball, athletics, or any other sport, mastering sport-specific skills requires years of structured practice. Athletes need proper coaching to refine movement patterns, improve coordination, and develop tactical awareness. Continuous skill development allows athletes to maximize performance and compete more effectively.\n\nKey components of a complete athlete development model include:\n\n- Strength and conditioning programs.\n- Sports-specific skill development.\n- Athlete performance tracking and analytics.\n- Mental conditioning and confidence building.\n- Sports nutrition and hydration.\n- Recovery and injury prevention.\n- Goal setting and long-term planning.\n- Leadership and personal development.\n\nMental performance has become one of the biggest differentiators between good athletes and elite performers. Confidence, focus, emotional control, and resilience are essential qualities that influence sports performance. Young athletes face pressure, setbacks, and challenges throughout their journey. Developing mental toughness helps them overcome adversity and maintain consistency even during difficult periods. Sports psychology techniques such as visualization, mindfulness, and positive self-talk are increasingly becoming an integral part of modern athlete development.\n\nNutrition is another critical factor that directly impacts athlete growth and sports performance. Proper sports nutrition provides the energy required for training, recovery, and competition. Balanced meals rich in proteins, carbohydrates, healthy fats, vitamins, and minerals support muscle development and improve endurance. Hydration and recovery nutrition are equally important for maintaining peak performance throughout the season.\n\nRecovery is often overlooked, yet it is one of the most important elements of long-term athlete development. Sleep, mobility exercises, stretching, hydration, and rest days allow the body to recover and adapt to training stress. Effective recovery management helps prevent injuries, reduces fatigue, and ensures athletes remain physically and mentally prepared for competition.\n\nThe rise of sports technology has revolutionized athlete development. Wearable devices, GPS trackers, video analysis tools, and AI-powered performance analytics provide valuable insights into athlete performance. Athlete performance tracking allows coaches to monitor speed, endurance, workload, and recovery, making it easier to create personalized training programs. Data-driven athlete development helps optimize performance while minimizing injury risks.\n\nParents, coaches, and schools all play a significant role in creating a supportive sports ecosystem. Young athletes thrive when they receive encouragement, guidance, and access to quality training resources. A positive environment that focuses on growth rather than immediate results promotes confidence and helps athletes enjoy the development process.\n\nThe Complete Athlete Development Model is not just about producing elite athletes. It is about nurturing healthier, stronger, and more resilient individuals. By integrating sports science, performance analytics, mental conditioning, and long-term athlete development principles, schools and sports organizations can create pathways that empower athletes to succeed both on and off the field.\n\nIn an era where sports performance is increasingly driven by science and technology, adopting a holistic athlete development model has become more important than ever. True success is achieved when athletes are given the tools, support, and opportunities to grow continuously. Building champions is not about quick results—it is about creating sustainable systems that develop excellence for life."
  },
  {
    id: 3,
    title: "How Performance Tracking Improves Athlete Growth",
    category: "Analytics",
    readTime: "5 min read",
    views: "2.3k views",
    tag: "Featured",
    image: blogSpeedImg,
    description: "Data and analytics have become powerful tools that help athletes train smarter and perform better. Measurable insights enable continuous improvement.",
    content: "In modern sports, success is no longer based solely on talent and hard work. Data and analytics have become powerful tools that help athletes train smarter and perform better. Athlete performance tracking has revolutionized the way coaches and players approach development, providing measurable insights that enable continuous improvement. From school sports to elite competition, performance tracking plays a crucial role in maximizing potential and supporting long-term athlete development.\n\nTraditionally, coaches relied on observation and experience to evaluate athletes. While these remain valuable, modern sports technology has introduced a data-driven approach that removes guesswork and provides objective information. By monitoring various performance metrics, athletes can understand their strengths, identify areas for improvement, and create personalized training plans that support sustainable growth.\n\nPerformance tracking allows athletes to measure progress over time rather than relying solely on competition results. Small improvements in speed, endurance, strength, and recovery often contribute significantly to overall performance. When athletes can visualize their progress through numbers and reports, they become more motivated and committed to their training journey.\n\nSome of the most important metrics used in athlete performance tracking include:\n\n- Speed and acceleration.\n- Strength and power output.\n- Endurance and cardiovascular fitness.\n- Agility and reaction time.\n- Training workload.\n- Recovery and fatigue levels.\n- Mobility and flexibility.\n- Match and practice statistics.\n\nOne of the biggest advantages of performance tracking is the ability to create personalized training programs. Every athlete develops differently, and what works for one player may not work for another. By analyzing performance data, coaches can tailor training sessions according to an athlete's specific needs. This individualized approach ensures balanced development and reduces the risk of overtraining.\n\nSports performance analytics also play a vital role in injury prevention. Excessive workload, inadequate recovery, and fatigue are common causes of injuries among young athletes. By tracking physical stress and recovery patterns, coaches can identify warning signs early and adjust training intensity accordingly. This helps athletes remain healthy and maintain consistent progress throughout the season.\n\nModern sports technology has made performance tracking more accessible than ever before. Wearable devices, GPS trackers, video analysis software, and AI-powered sports analytics platforms provide real-time insights into athletic performance. These technologies are increasingly being adopted in schools, academies, and professional sports organizations to support athlete growth and improve training efficiency.\n\nPerformance tracking offers several benefits for athletes and coaches:\n\n- Objective measurement of progress.\n- Better decision-making through data-driven insights.\n- Customized training programs.\n- Improved motivation and accountability.\n- Reduced risk of injuries and burnout.\n- Enhanced recovery management.\n- Long-term athlete development support.\n- Greater consistency in performance.\n\nBeyond physical development, performance tracking also contributes to mental growth. Athletes who understand their progress are often more confident and focused. Instead of becoming discouraged by occasional setbacks, they learn to trust the process and appreciate gradual improvements. This mindset helps build resilience and promotes a culture of continuous learning.\n\nFor young athletes, performance tracking creates a strong foundation for future success. Rather than chasing short-term victories, it encourages steady development and long-term planning. Coaches can identify talent early, monitor progress systematically, and provide targeted support that aligns with each athlete's goals.\n\nAs sports continue to evolve, data and analytics will become even more important in athlete development. Performance tracking is no longer limited to elite professionals; it has become an essential component of modern training systems. By embracing sports technology and adopting a data-driven approach, athletes can train more effectively, prevent injuries, and unlock their full potential. Growth is not measured only by medals and trophies—it is measured by consistent improvement, and performance tracking provides the roadmap that makes that improvement possible."
  },
  {
    id: 4,
    title: "From School Sports to Elite Performance",
    category: "Pathways",
    readTime: "8 min read",
    views: "1.9k views",
    tag: "Must Read",
    image: blogScoutingImg,
    description: "Schools play a critical role in identifying talent and creating an environment where young athletes can transition from grassroots to elite levels.",
    content: "Every elite athlete starts somewhere, and for most champions, the journey begins long before they step onto international stages. Schools play a critical role in identifying talent, developing fundamental skills, and creating an environment where young athletes can thrive. A strong school sports ecosystem serves as the foundation for long-term athlete development, helping students transition from grassroots participation to elite performance through structured training, sports science, and continuous support.\n\nIn many countries that dominate global sports, schools act as talent development hubs. They provide young athletes with access to quality coaching, competitive opportunities, and resources that nurture both physical and mental growth. In India, however, sports are often considered secondary to academics, causing many talented students to miss opportunities that could transform their future.\n\nThe path from school sports to elite performance is not built overnight. It is a gradual process that focuses on developing athletes through different stages of growth. During the early years, children need to build fundamental movement skills such as running, jumping, coordination, balance, and agility. These skills form the basis for future athletic success and allow young players to adapt to different sports with ease.\n\nAs athletes grow, training becomes more specialized and structured. Coaches begin focusing on technical development, tactical understanding, strength and conditioning, and sport-specific skills. At this stage, athlete performance tracking becomes increasingly important, helping coaches monitor progress and design training programs based on individual needs.\n\nSeveral factors contribute to the journey from school sports to elite performance:\n\n- Structured athlete development programs.\n- Access to qualified coaches and mentors.\n- Sports performance analytics and technology.\n- Strength and conditioning training.\n- Proper nutrition and recovery strategies.\n- Competitive exposure and tournaments.\n- Mental toughness and confidence building.\n- Long-term planning and goal setting.\n\nPhysical development alone is not enough to create elite athletes. Mental resilience plays an equally important role. Competition often brings pressure, setbacks, injuries, and failures. Athletes who develop confidence, discipline, focus, and emotional control are better prepared to perform consistently and overcome challenges. Building these qualities from an early age helps students grow into well-rounded individuals both on and off the field.\n\nSports science has become a game changer in athlete development. Modern training methods combine biomechanics, recovery protocols, nutrition, and performance analytics to optimize results. Through wearable technology and data-driven insights, coaches can monitor workload, prevent injuries, and maximize performance. These advancements have transformed how athletes train and have made elite-level preparation more accessible than ever before.\n\nNutrition and recovery are also essential components of sustained success. Young athletes require proper hydration, balanced diets, and sufficient rest to support growth and performance. Ignoring recovery often leads to fatigue, burnout, and injuries that can derail an athlete's progress. Successful sports programs emphasize recovery as much as training itself.\n\nCoaches and mentors play a significant role in shaping future champions. Beyond teaching skills, they provide guidance, motivation, and emotional support that help athletes navigate challenges. Parents also contribute by creating a positive environment that encourages effort and personal growth rather than focusing solely on winning.\n\nSchool sports offer benefits that extend far beyond professional competition. Students who participate in sports develop leadership skills, teamwork, communication, discipline, and time management abilities that remain valuable throughout life. Even those who do not pursue sports professionally gain experiences that contribute to academic and career success.\n\nIndia possesses enormous sporting talent, and schools have the potential to become the starting point for the country's next generation of champions. By investing in sports infrastructure, embracing sports technology, and promoting long-term athlete development, schools can bridge the gap between grassroots participation and elite performance. The journey to international success begins with providing young athletes the right opportunities, support, and environment to realize their full potential."
  },
  {
    id: 5,
    title: "Creating Elite Mindsets in Young Athletes",
    category: "Mindset",
    readTime: "6 min read",
    views: "1.1k views",
    tag: "New",
    image: blogRecoveryImg,
    description: "Developing an elite mindset based on discipline, resilience, and confidence is just as important as physical training.",
    content: "Talent and physical ability may give athletes an early advantage, but mindset is often what separates good players from great ones. Behind every elite performer lies a strong mentality built on discipline, resilience, confidence, and a willingness to continuously improve. Developing an elite mindset in young athletes is just as important as improving speed, strength, or technical skills. In today's competitive sporting environment, mental toughness has become an essential component of long-term athlete development.\n\nYoung athletes face numerous challenges throughout their journey. They experience victories and defeats, injuries and recoveries, pressure and expectations. How they respond to these situations determines not only their sporting success but also their personal growth. Building mental resilience at an early age helps athletes handle setbacks, remain motivated, and maintain focus even under difficult circumstances.\n\nOne of the most important characteristics of elite athletes is the growth mindset. Athletes with a growth mindset believe that abilities can be developed through effort, consistency, and learning. Instead of fearing mistakes, they view them as opportunities to improve. This mindset encourages patience, perseverance, and a commitment to long-term progress rather than instant success.\n\nSeveral qualities contribute to developing an elite mindset:\n\n- Discipline and consistency.\n- Confidence and self-belief.\n- Emotional control under pressure.\n- Resilience after failures and setbacks.\n- Focus and concentration.\n- Accountability and responsibility.\n- Positive attitude and adaptability.\n- Commitment to continuous improvement.\n\nConfidence plays a major role in athletic performance. Confident athletes trust their preparation and perform with greater freedom. However, confidence is not built overnight. It develops through regular practice, small victories, and consistent progress. Coaches and parents can help build confidence by focusing on effort, learning, and development rather than only on results.\n\nGoal setting is another powerful tool for young athletes. Clear and measurable goals provide direction and motivation throughout the training process. Instead of focusing solely on winning competitions, athletes should learn to set performance goals that encourage gradual improvement. Breaking larger goals into smaller milestones makes progress easier to track and keeps motivation high.\n\nMental toughness also involves learning how to manage pressure. Competitions naturally create stress and expectations, but elite athletes understand how to channel that pressure into performance. Techniques such as visualization, positive self-talk, breathing exercises, and mindfulness can help athletes remain calm and focused during important moments.\n\nModern sports science increasingly recognizes the importance of psychological preparation. Many elite sports organizations invest in mental performance training because they understand that physical talent alone is not enough. Athletes who are mentally strong are more likely to recover from setbacks, remain disciplined during difficult periods, and maintain consistency over the long term.\n\nParents and coaches have a tremendous influence on shaping an athlete's mindset. A supportive environment that emphasizes growth and learning helps young athletes develop confidence and enjoy the process. Excessive pressure and unrealistic expectations, on the other hand, can lead to stress, anxiety, and burnout. Encouraging effort, celebrating progress, and teaching athletes to embrace challenges creates a healthier and more sustainable approach to sports.\n\nSports also teach valuable life skills that extend beyond competition. Young athletes learn leadership, communication, teamwork, problem-solving, and responsibility. These qualities contribute to success in academics, careers, and personal relationships. In many ways, sports become a platform for character development and lifelong learning.\n\nCreating elite mindsets in young athletes is not about producing champions overnight. It is about nurturing individuals who possess the resilience, discipline, and confidence to overcome obstacles and strive for excellence. When mental development is given the same importance as physical training, athletes are better equipped to unlock their full potential and achieve success both on and off the field."
  },
  {
    id: 6,
    title: "How Sports Build Future Leaders",
    category: "Leadership",
    readTime: "7 min read",
    views: "1.2k views",
    tag: "Popular",
    image: blogSpeedImg,
    description: "Participation in sports plays a vital role in shaping character, developing leadership skills, and preparing young individuals for success in life.",
    content: "Sports are often associated with medals, trophies, and competition, but their impact extends far beyond the playing field. Participation in sports plays a vital role in shaping character, developing leadership skills, and preparing young individuals for success in life. From school sports programs to elite competitions, athletes learn valuable lessons that help them become confident, responsible, and resilient leaders.\n\nLeadership is not something that develops overnight. It is built through experiences, challenges, and teamwork. Sports provide an environment where young athletes learn to communicate effectively, take responsibility, and work towards common goals. Whether leading a team during a match or supporting teammates during difficult moments, athletes develop qualities that are essential in every aspect of life.\n\nOne of the biggest advantages of participating in sports is learning teamwork. Success in sports often depends on cooperation, trust, and mutual respect. Athletes understand that individual talent alone is not enough and that collective effort plays a crucial role in achieving results. These experiences help students become better collaborators and future leaders in academics, careers, and society.\n\nSports teach discipline and accountability. Athletes must follow training schedules, maintain fitness, and consistently work towards improvement. They learn that success comes through dedication, patience, and hard work. These habits eventually translate into strong work ethics and professional responsibility.\n\nSome of the most valuable leadership qualities developed through sports include:\n\n- Communication and teamwork.\n- Confidence and self-belief.\n- Discipline and consistency.\n- Decision-making under pressure.\n- Responsibility and accountability.\n- Adaptability and resilience.\n- Time management and focus.\n- Problem-solving and strategic thinking.\n\nAnother important lesson sports teach is how to handle success and failure. Winning brings confidence, but losses often provide the greatest opportunities for growth. Athletes learn to accept setbacks, analyze mistakes, and come back stronger. This resilience is one of the defining characteristics of effective leaders.\n\nSports also encourage individuals to step outside their comfort zones. Athletes regularly face pressure, competition, and uncertainty. These experiences strengthen mental toughness and help individuals develop the confidence to take calculated risks and make important decisions. Leaders who remain calm under pressure often perform better in both professional and personal situations.\n\nModern athlete development programs increasingly emphasize leadership alongside physical performance. Coaches understand that developing character is just as important as improving technical skills. Through mentorship and team activities, young athletes learn how to motivate others, set examples, and inspire their teammates.\n\nTime management is another critical skill developed through sports. Student-athletes learn to balance academics, training, competitions, and personal responsibilities. This ability to prioritize tasks and manage commitments effectively becomes invaluable later in life.\n\nSports promote empathy and emotional intelligence. Team environments expose athletes to different personalities, cultures, and perspectives. Learning to support teammates, resolve conflicts, and celebrate collective achievements helps build stronger interpersonal skills. These qualities are increasingly recognized as essential traits of successful leaders.\n\nMany of the world's most successful business executives, entrepreneurs, and professionals attribute their leadership abilities to lessons learned through sports. The discipline, perseverance, and teamwork developed during athletic journeys often translate directly into success in other fields.\n\nUltimately, sports are not just about creating champions; they are about creating individuals who can inspire, lead, and contribute positively to society. By investing in school sports development and encouraging participation from an early age, we can nurture a generation of confident leaders equipped with the skills needed to thrive in an ever-changing world."
  },
  {
    id: 7,
    title: "Why Schools Must Invest in Sports Development",
    category: "Investment",
    readTime: "6 min read",
    views: "1.5k views",
    tag: "Essential",
    image: blogRecoveryImg,
    description: "A balanced approach combining quality education with structured sports development helps students become healthier, more confident, and resilient.",
    content: "Education has traditionally focused on academics as the primary measure of success, but the modern world demands a more balanced approach. Schools are no longer just institutions for academic learning; they are responsible for nurturing well-rounded individuals who possess physical fitness, leadership skills, confidence, and resilience. This is why investing in sports development has become increasingly important. A strong school sports ecosystem benefits not only aspiring athletes but every student who participates in physical activity.\n\nSports contribute significantly to the overall development of children. Regular participation improves physical health, enhances concentration, reduces stress, and promotes emotional well-being. Numerous studies have shown that students involved in sports often perform better academically because physical activity helps improve memory, focus, and time management skills. Schools that prioritize sports create an environment that supports both educational and personal growth.\n\nDespite India's vast talent pool, many schools still lack adequate sports infrastructure and structured athlete development programs. Limited facilities, insufficient coaching support, and a lack of sports science integration often prevent young athletes from reaching their potential. Investing in sports development can help bridge this gap and provide students with opportunities to excel.\n\nThe benefits of investing in school sports extend far beyond competition and medals. Schools that prioritize sports can create healthier, more confident, and more disciplined students. Key advantages include:\n\n- Improved physical and mental health.\n- Enhanced leadership and teamwork skills.\n- Better academic performance and concentration.\n- Increased confidence and self-esteem.\n- Development of discipline and responsibility.\n- Reduced stress and improved emotional well-being.\n- Opportunities for scholarships and athletic careers.\n- Creation of lifelong healthy habits.\n\nModern sports development goes beyond providing playgrounds and organizing tournaments. Schools today have access to sports technology and athlete performance tracking systems that can significantly enhance training and development. Performance analytics allow coaches to monitor progress, identify strengths and weaknesses, and design personalized programs that support long-term athlete development.\n\nAnother important reason schools should invest in sports is the growing career opportunities within the sports industry. Sports management, sports science, physiotherapy, coaching, analytics, nutrition, and fitness are rapidly expanding sectors. By exposing students to sports at an early age, schools can help them discover passions and career paths that extend beyond becoming professional athletes.\n\nSports also play a crucial role in character building. Through wins and losses, students learn perseverance, resilience, teamwork, and leadership. These experiences prepare them to face challenges in academics, careers, and life. Athletes understand the importance of hard work, consistency, and continuous improvement—qualities that are highly valued in every profession.\n\nParents and educators often worry that sports may distract students from academics. However, successful education systems around the world have demonstrated that academics and sports complement each other rather than compete. Student-athletes often develop superior time management skills and learn how to balance multiple responsibilities effectively.\n\nInvesting in sports development also helps schools build a stronger community. Sports events encourage participation, foster school spirit, and create a sense of belonging among students, teachers, and parents. A vibrant sports culture enhances the overall educational experience and contributes to the holistic development of students.\n\nAs India aims to become a global sporting nation, schools must serve as the foundation for talent identification and athlete development. Creating quality sports facilities, providing access to qualified coaches, and embracing sports science can transform schools into centers of excellence. More importantly, these investments will help develop healthier, happier, and more capable individuals who are prepared to succeed in every area of life.\n\nSports should not be viewed as an optional activity but as an essential part of education. By investing in sports development today, schools are investing in the leaders, innovators, and champions of tomorrow."
  },
  {
    id: 8,
    title: "The Future of Sports Technology in Schools",
    category: "Tech",
    readTime: "5 min read",
    views: "1.3k views",
    tag: "Deep Dive",
    image: blogSpeedImg,
    description: "From wearable devices to AI-powered sports analytics, modern technology is revolutionizing how school sports programs operate.",
    content: "Technology is transforming every aspect of modern life, and sports are no exception. From wearable devices and performance analytics to artificial intelligence and video analysis, sports technology is revolutionizing how athletes train, recover, and perform. As schools increasingly recognize the importance of structured athlete development, integrating sports technology into school sports programs has become essential for preparing the next generation of athletes and promoting overall student well-being.\n\nTraditionally, sports training relied heavily on observation and experience. While these methods remain valuable, advancements in sports science and data analytics have introduced a more objective and personalized approach to athlete development. Schools now have the opportunity to use technology not only to identify talent but also to track progress, prevent injuries, and optimize performance.\n\nOne of the biggest advantages of sports technology is athlete performance tracking. By collecting and analyzing data, coaches can gain valuable insights into an athlete's strengths, weaknesses, and development patterns. Metrics such as speed, endurance, agility, workload, and recovery provide a clearer understanding of performance and allow training programs to be tailored to individual needs.\n\nModern sports technology offers numerous tools that can enhance school sports development, including:\n\n- Wearable fitness trackers and smartwatches.\n- GPS-based performance monitoring systems.\n- Video analysis software for technical improvement.\n- AI-powered sports analytics platforms.\n- Recovery and workload management tools.\n- Mobile applications for fitness and training plans.\n- Virtual coaching and online learning platforms.\n- Data-driven athlete performance dashboards.\n\nPerformance tracking allows coaches to move beyond guesswork and make informed decisions. Instead of applying the same training methods to every athlete, data-driven insights help create personalized development plans that support long-term athlete growth. This approach not only improves performance but also reduces the risk of injuries caused by overtraining or improper workload management.\n\nSports technology is also making high-quality coaching more accessible. Through digital platforms and video analysis, athletes can receive feedback, review techniques, and learn from experts regardless of their location. Schools in smaller cities and rural areas can leverage these innovations to bridge the gap between grassroots participation and elite-level training.\n\nAnother important aspect of sports technology is injury prevention. Young athletes are particularly vulnerable to overuse injuries and fatigue. Monitoring recovery patterns, sleep quality, and training loads enables coaches to identify warning signs before they become serious problems. This proactive approach helps maintain athlete health and ensures sustainable development.\n\nArtificial intelligence and machine learning are expected to play an even greater role in the future of sports. AI-powered systems can analyze performance trends, predict injury risks, and recommend customized training programs based on real-time data. These technologies are already being used by professional sports organizations and are gradually becoming more accessible to schools and academies.\n\nThe integration of sports science and technology also promotes a culture of continuous improvement. Athletes become more engaged when they can visualize their progress and understand the impact of their training efforts. Performance analytics provide measurable goals, making development more motivating and rewarding for students.\n\nBeyond elite athlete development, sports technology can benefit every student. Fitness tracking applications and health-monitoring tools encourage active lifestyles and promote awareness about physical well-being. Schools that embrace technology create environments where students are empowered to take charge of their health and fitness.\n\nAs India aims to strengthen its sports ecosystem, technology will play a crucial role in shaping the future of school sports. Investing in sports technology today can help schools identify talent earlier, support athlete development more effectively, and create pathways to higher levels of competition.\n\nThe future of sports will be driven by data, innovation, and science. Schools that adopt these advancements will not only develop better athletes but also foster healthier, smarter, and more confident students. By embracing sports technology, educational institutions can ensure that young athletes are equipped with the tools and opportunities needed to thrive in an increasingly competitive world."
  },
  {
    id: 9,
    title: "Building Champions Beyond the Playing Field",
    category: "Growth",
    readTime: "7 min read",
    views: "950 views",
    tag: "Featured",
    image: blogRecoveryImg,
    description: "True athletic success lies in developing life skills, teamwork, responsibility, and empathy that remain valuable throughout life.",
    content: "Success in sports is often measured by medals, trophies, and records, but the true impact of athletics goes far beyond competition. Sports have the power to shape character, instill values, and develop life skills that help individuals succeed in every aspect of life. While producing elite athletes is important, the ultimate goal of sports development should be to build champions beyond the playing field—individuals who demonstrate leadership, discipline, resilience, and a commitment to lifelong growth.\n\nParticipation in sports teaches lessons that classrooms alone cannot provide. Athletes learn the value of hard work, consistency, and perseverance through daily training and competition. They understand that success does not come overnight but requires dedication, patience, and the ability to overcome setbacks. These experiences prepare young people to face challenges confidently, both in their personal and professional lives.\n\nOne of the greatest benefits of sports is character development. Athletes are constantly exposed to situations that test their mental strength and emotional maturity. Whether dealing with defeat, recovering from injuries, or handling pressure during important matches, sports teach resilience and adaptability. These qualities become invaluable throughout life and contribute to long-term success.\n\nSports help develop essential life skills such as:\n\n- Leadership and teamwork.\n- Discipline and responsibility.\n- Communication and collaboration.\n- Time management and organization.\n- Problem-solving and decision-making.\n- Emotional intelligence and empathy.\n- Confidence and self-belief.\n- Perseverance and resilience.\n\nLeadership is one of the most significant qualities developed through sports. Athletes learn to motivate teammates, communicate effectively, and lead by example. These experiences foster confidence and accountability, helping individuals become effective leaders in academics, business, and society. Many successful entrepreneurs, executives, and innovators credit sports for teaching them valuable leadership lessons.\n\nSports also teach individuals how to manage success and failure. Winning builds confidence, but losses often provide the greatest opportunities for learning and growth. Athletes develop the ability to accept setbacks, analyze mistakes, and continue improving without losing motivation. This growth mindset helps individuals remain adaptable and resilient in an ever-changing world.\n\nModern athlete development programs increasingly recognize the importance of holistic growth. Coaches and sports organizations now emphasize mental conditioning, emotional well-being, and leadership development alongside physical training. The goal is not only to create successful athletes but also to develop responsible and confident individuals capable of making meaningful contributions to society.\n\nAnother important aspect of sports is the sense of community and belonging they create. Team environments teach empathy, respect, and cooperation. Athletes learn to appreciate diverse perspectives, support one another, and celebrate collective achievements. These experiences strengthen social skills and help build lasting relationships.\n\nSports also encourage healthy lifestyles and lifelong habits. Students who participate in sports often develop a greater awareness of fitness, nutrition, and overall well-being. The discipline acquired through training frequently carries over into academics and careers, enabling individuals to maintain balance and productivity throughout their lives.\n\nIn today's rapidly evolving world, qualities such as resilience, adaptability, and teamwork are more valuable than ever. Sports provide a unique platform for nurturing these traits and preparing young people for challenges beyond athletics. Success should not be defined solely by championships and medals but by the ability to inspire others, contribute positively to society, and continue striving for excellence.\n\nBuilding champions beyond the playing field means recognizing that sports are a tool for personal transformation. By investing in school sports development, embracing holistic athlete development, and promoting values-driven training, we can create individuals who excel not only in competition but also in life. True champions are remembered not just for what they achieve on the field, but for the character, leadership, and impact they leave behind."
  },
  {
    id: 10,
    title: "Sports vs Academics: Why Students Need Both",
    category: "Education",
    readTime: "8 min read",
    views: "1.6k views",
    tag: "Essential",
    image: blogNutritionImg,
    description: "Academics and sports are not competitors; they complement each other to support holistic growth and superior performance.",
    content: "For decades, the debate between sports and academics has been viewed as an either-or choice. Parents and educators have often prioritized academic excellence while considering sports as merely an extracurricular activity. However, modern research and successful education systems around the world have shown that academics and sports are not competitors—they complement each other. A balanced approach that combines quality education with structured sports development helps students become healthier, more disciplined, and better prepared for future challenges.\n\nSports and academics contribute to different aspects of a student's growth. Academics enhance intellectual abilities, critical thinking, and subject knowledge, while sports develop physical fitness, emotional resilience, teamwork, and leadership skills. Together, they create a holistic learning environment that supports overall development.\n\nOne of the biggest misconceptions surrounding sports is that participation negatively affects academic performance. In reality, studies have shown that students involved in sports often perform better in school. Regular physical activity improves concentration, memory, and cognitive function, helping students stay focused and productive. Sports also teach discipline and time management, enabling students to balance multiple responsibilities effectively.\n\nStudents who actively participate in sports gain several advantages, including:\n\n- Improved concentration and memory.\n- Better physical and mental health.\n- Enhanced leadership and teamwork skills.\n- Stronger discipline and work ethic.\n- Increased confidence and self-esteem.\n- Better stress management and emotional well-being.\n- Improved time management abilities.\n- Development of resilience and perseverance.\n\nSports provide an outlet for stress and help students maintain emotional balance. Academic pressure is a common source of anxiety among young people, and physical activity serves as a natural way to reduce tension and boost mood. By encouraging students to participate in sports, schools can promote healthier lifestyles and create environments that support both intellectual and physical growth.\n\nTo build a culture where sports and academics co-exist, schools must design balanced schedules and provide support for student-athletes. This includes offering make-up exams for students participating in tournaments, integrating sports science into the curriculum, and providing access to quality coaching. A collaborative effort between teachers, coaches, and parents is necessary to ensure that students can excel in both areas without feeling overwhelmed.\n\nThe benefits of a balanced approach extend far beyond school years. The discipline, resilience, and teamwork learned on the sports field, combined with the knowledge and analytical skills acquired in the classroom, prepare students to become effective leaders and innovators in their careers. Educational institutions that recognize the value of both sports and academics play a vital role in shaping capable and well-rounded citizens.\n\nIn conclusion, sports and academics are not mutually exclusive. Both are essential components of a complete education that prepares students for success in life. By investing in sports infrastructure and promoting a balanced approach to learning, schools can unlock the full potential of their students and build a stronger, healthier foundation for the future."
  },
  {
    id: 11,
    title: "The Power of Data in Athlete Performance",
    category: "Data",
    readTime: "6 min read",
    views: "1.1k views",
    tag: "Deep Dive",
    image: blogSpeedImg,
    description: "Data-driven athlete development is transforming coaching, training personalization, and physical recovery from the grassroots up.",
    content: "The world of sports has evolved significantly over the last decade. Gone are the days when coaching decisions were based solely on experience and observation. Today, data and analytics are transforming how athletes train, recover, and perform. From grassroots programs to elite competitions, data-driven athlete development has become an essential part of modern sports. By using performance insights and sports technology, coaches and athletes can make smarter decisions that maximize potential and support long-term growth.\n\nData provides an objective way to measure performance. Instead of relying on assumptions, coaches can analyze various metrics to understand an athlete's strengths, weaknesses, and areas that require improvement. This approach allows training programs to be customized according to individual needs, ensuring that athletes develop efficiently while minimizing the risk of injuries and burnout.\n\nPerformance tracking plays a crucial role in modern athlete development. Metrics such as speed, endurance, agility, workload, recovery, and strength help coaches monitor progress over time. Small improvements that may not be visible during practice become measurable through analytics, allowing athletes to appreciate their progress and stay motivated.\n\nKey areas where data influences sports performance include:\n\n- Speed and acceleration analysis.\n- Strength and power measurements.\n- Endurance and cardiovascular fitness.\n- Training workload management.\n- Recovery and fatigue monitoring.\n- Injury prevention and rehabilitation.\n- Tactical and technical performance evaluation.\n- Long-term athlete development planning.\n\nOne of the greatest benefits of data-driven sports performance is personalization. Every athlete develops differently, and training programs must reflect these differences. Performance analytics enable coaches to tailor workouts, recovery schedules, and skill development plans according to an athlete's age, physical condition, and sporting goals. This personalized approach helps optimize performance while minimizing risks."
  }
];

const GALLERY_IMAGES = [
  {
    id: 1,
    category: "ATHLETE DEVELOPMENT",
    title: "Pre-Season Conditioning",
    description: "Developing core athletic power and biomechanical longevity.",
    image: runnerAthleteImg,
    size: "medium-vertical"
  },
  {
    id: 2,
    category: "PERFORMANCE TRACKING",
    title: "Vitals and KPI Assessment",
    description: "Tracking real-time biomechanics and performance statistics.",
    image: blogSpeedImg,
    size: "medium-horizontal"
  },
  {
    id: 3,
    category: "SCHOOL SPORTS",
    title: "Inter-School Championships",
    description: "Young athletes showcasing teamwork and agility in state tournaments.",
    image: schoolSportsImg,
    size: "small"
  },
  {
    id: 4,
    category: "ATHLETE WELLNESS",
    title: "Cognitive Focus Workshop",
    description: "Mental conditioning sessions to build under-pressure resilience.",
    image: blogRecoveryImg,
    size: "small"
  },
  {
    id: 5,
    category: "SUCCESS STORIES",
    title: "Path to Excellence",
    description: "Transitioning from school sports into professional club academies.",
    image: blogScoutingImg,
    size: "large-square"
  },
  {
    id: 6,
    category: "TRAINING SESSIONS",
    title: "Speed and Agility Drill",
    description: "Unlocking fast-twitch muscle fibers for explosive first-step acceleration.",
    image: coachClipboardImg,
    size: "medium-vertical"
  },
  {
    id: 7,
    category: "TEAM ACTIVITIES",
    title: "Dynamic Coaching Work",
    description: <><span className="undong-brand">Undong</span> sports panel evaluating player biomechanics and statistics.</>,
    image: newsletterAthleteImg,
    size: "medium-horizontal"
  },
  {
    id: 8,
    category: "NUTRITION",
    title: "Hydration & Fuel Blueprint",
    description: "Maintaining glycogen balance and mineral hydration during play.",
    image: blogNutritionImg,
    size: "small"
  },
  {
    id: 9,
    category: "ATHLETE WELLNESS",
    title: "Endurance & Posture Sync",
    description: "Correcting movement compensations for safe, long-term development.",
    image: runningImg,
    size: "small"
  }
];

const getDarkerShade = (color) => {
  switch (color) {
    case '#E8B8F0':
      return '#884C91'; // Darker lavender/pink
    case '#D4E84A':
      return '#6A8204'; // Darker lime
    case '#6B6BD6':
      return '#3E3EAD'; // Darker indigo
    default:
      return 'var(--dark)';
  }
};

export default function BlogsView() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Touch handlers for swipe detection on mobile lightbox
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    } else if (isRightSwipe) {
      setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const renderCarouselRow = (title, articlesList) => {
    return (
      <div className="netflix-row-wrap" style={{ marginBottom: '40px' }}>
        <h3 className="netflix-row-title" style={{
          fontFamily: 'var(--font-bebas)',
          fontSize: '26px',
          letterSpacing: '1px',
          color: '#111',
          marginBottom: '16px',
          paddingLeft: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {title} <ChevronRight size={18} style={{ color: 'var(--lime)' }} />
        </h3>

        <div className="netflix-row-scroll" style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          padding: '10px 4px 20px 4px',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // IE/Edge
        }}>
          {articlesList.map((article) => {
            // Solid colors from the user palette
            const COLORS = ['#E8B8F0', '#D4E84A', '#6B6BD6'];
            const tileBg = COLORS[(article.id - 1) % COLORS.length];
            const textColor = tileBg === '#6B6BD6' ? 'var(--white)' : 'var(--dark)';

            return (
              <motion.div
                key={article.id}
                className="netflix-card-container"
                style={{
                  flex: '0 0 auto',
                  width: '290px',
                  position: 'relative',
                  cursor: 'pointer'
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  zIndex: 10,
                  transition: { duration: 0.25, ease: 'easeOut' }
                }}
                onClick={() => setSelectedArticle(article)}
              >
                {/* Tile Frame */}
                <div style={{
                  height: '170px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: 'none',
                  boxShadow: 'none',
                  background: tileBg
                }}>
                  {/* Top-Right Badge */}
                  {article.tag && (
                    <span style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: article.tag === 'Trending' ? 'var(--lime)' : 'var(--lavender)',
                      color: 'var(--dark)',
                      fontSize: '10px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '50px',
                      border: 'none',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      zIndex: 3
                    }}>
                      {article.tag}
                    </span>
                  )}

                  {/* Card Content Text */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    padding: '16px',
                    color: textColor,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    height: '100%',
                    boxSizing: 'border-box'
                  }}>
                    <span style={{
                      color: textColor,
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '4px',
                      opacity: 0.85
                    }}>
                      {article.category}
                    </span>

                    <h4 style={{
                      fontSize: '14.5px',
                      fontWeight: 700,
                      lineHeight: '1.35',
                      margin: 0,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      color: textColor
                    }}>
                      {article.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="section" id="blogs" style={{ paddingBottom: '80px' }}>
      <style dangerouslySetInnerHTML={{
        __html: `
        .blog-hero-banner {
          position: relative;
          width: 100%;
          aspect-ratio: 2 / 1;
          max-height: 480px;
          border-radius: 24px;
          overflow: hidden;
          margin-bottom: 48px;
          background-size: cover;
          background-position: center;
          background-image: url(${blogBanner});
        }
        @media (max-width: 768px) {
          .blog-hero-banner {
            border-radius: 16px;
            margin-bottom: 32px;
          }
        }
        `
      }} />

      <div className="blog-hero-banner" />

      {/* NETFLIX-STYLE Horizontal Rails */}
      {renderCarouselRow("Trending Now", BLOG_ARTICLES)}
      {renderCarouselRow("Sports Science & Performance Analytics", [BLOG_ARTICLES[1], BLOG_ARTICLES[2], BLOG_ARTICLES[7], BLOG_ARTICLES[10]])}
      {renderCarouselRow("Ecosystem, Mindset & Leadership", [BLOG_ARTICLES[0], BLOG_ARTICLES[3], BLOG_ARTICLES[4], BLOG_ARTICLES[5], BLOG_ARTICLES[6], BLOG_ARTICLES[8], BLOG_ARTICLES[9]])}

      {/* PREMIUM GALLERY SUBSECTION */}
      <div className="section-label" style={{ marginTop: '80px' }}>
        <Image size={14} />
        GALLERY
      </div>
      <div className="section-title">MOMENTS FROM OUR ECOSYSTEM</div>
      {/*
      <p style={{
        fontFamily: 'var(--font-dm)',
        fontSize: '15.5px',
        color: '#555',
        maxWidth: '680px',
        lineHeight: '1.6',
        margin: '-30px 0 40px 0'
      }}>
        Explore athlete journeys, training sessions, events, achievements, wellness initiatives, competitions, and community highlights.
      </p>
      */}

      {/* Masonry Grid
      <motion.div 
        className="gallery-grid"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
      >
        {GALLERY_IMAGES.map((img, idx) => (
          <motion.div
            key={img.id}
            className={`gallery-card size-${img.size}`}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 22 } }
            }}
            onClick={() => setLightboxIndex(idx)}
          >
            <img src={img.image} alt={img.title} className="gallery-card-img" />
            <div className="gallery-overlay">
              <span className="gallery-overlay-cat">{img.category}</span>
              <h4 className="gallery-overlay-title">{img.title}</h4>
              <p className="gallery-overlay-desc">{img.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      */}

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              className="lightbox-container"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close Gallery Lightbox"
              >
                <X size={18} />
              </button>

              {/* Image Container with Nav Buttons */}
              <div
                className="lightbox-img-wrap"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Prev Button */}
                <button
                  className="lightbox-nav-btn prev"
                  onClick={() => setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Main Preview Image */}
                <motion.img
                  key={GALLERY_IMAGES[lightboxIndex].id}
                  src={GALLERY_IMAGES[lightboxIndex].image}
                  alt={GALLERY_IMAGES[lightboxIndex].title}
                  className="lightbox-img"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                />

                {/* Next Button */}
                <button
                  className="lightbox-nav-btn next"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)}
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Info Area below Image */}
              <div className="lightbox-info">
                <span className="lightbox-cat">{GALLERY_IMAGES[lightboxIndex].category}</span>
                <h3 className="lightbox-title">{GALLERY_IMAGES[lightboxIndex].title}</h3>
                <p className="lightbox-desc">{GALLERY_IMAGES[lightboxIndex].description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ARTICLE VIEWER MODAL */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            className="modal-overlay"
            onClick={() => setSelectedArticle(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 1000 }}
          >
            <motion.div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              style={{ maxWidth: '750px' }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedArticle(null)}
                data-hover="pointer"
                style={{ background: 'var(--white)', border: '1.5px solid var(--dark)', boxShadow: '2px 2px 0 var(--dark)' }}
              >
                <X size={18} color="#111" />
              </button>

              {(() => {
                const COLORS = ['#E8B8F0', '#D4E84A', '#6B6BD6'];
                const activeTileBg = COLORS[(selectedArticle.id - 1) % COLORS.length];
                const activeDarkerShade = getDarkerShade(activeTileBg);

                return (
                  <div className="modal-body" style={{ padding: '40px 30px 30px 30px' }}>
                    {/* Badges Container */}
                    <div style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '16px',
                      paddingRight: '40px' // Leave space for close button
                    }}>
                      <span className="modal-badge" style={{
                        background: activeTileBg === '#6B6BD6' ? 'var(--lime)' : activeTileBg,
                        color: 'var(--dark)',
                        border: `1.5px solid ${activeDarkerShade}`,
                        boxShadow: `2px 2px 0 ${activeDarkerShade}`,
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        fontSize: '11px',
                        padding: '3px 10px',
                        borderRadius: '50px'
                      }}>
                        {selectedArticle.category}
                      </span>
                      <span className="modal-badge" style={{
                        background: 'var(--white)',
                        color: 'var(--dark)',
                        border: '1.5px solid var(--dark)',
                        fontWeight: 600,
                        fontSize: '11px',
                        padding: '3px 10px',
                        borderRadius: '50px'
                      }}>
                        {selectedArticle.readTime}
                      </span>
                    </div>

                    {/* Title matches the color of the box it is in */}
                    <h2 className="modal-title" style={{
                      fontFamily: 'var(--font-bebas)',
                      fontSize: '38px',
                      lineHeight: '1.1',
                      color: activeDarkerShade,
                      marginBottom: '16px',
                      paddingRight: '40px' // Leave space for close button
                    }}>
                      {selectedArticle.title}
                    </h2>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '1.5px solid var(--dark)',
                      paddingBottom: '16px',
                      marginBottom: '20px',
                      fontSize: '13px',
                      color: '#666'
                    }}>
                      <div>
                        <span>Author: <strong className="undong-brand">Undong</strong> <strong>Sports Science Panel</strong></span>
                      </div>
                    </div>

                    <div className="modal-desc" style={{
                      fontSize: '15px',
                      lineHeight: '1.75',
                      color: '#222',
                      maxHeight: '450px',
                      overflowY: 'auto',
                      paddingRight: '10px'
                    }}>
                      <p style={{ fontWeight: 600, color: '#000', marginBottom: '16px' }}>{selectedArticle.description}</p>
                      <p style={{ whiteSpace: 'pre-line' }}>{selectedArticle.content}</p>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}