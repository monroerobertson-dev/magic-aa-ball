import { useState, useEffect, useRef, useCallback } from "react";

const QUOTES = [
  // The Promises
  { text: "We are going to know a new freedom and a new happiness.", source: "The Promises", page: "p. 83" },
  { text: "We will not regret the past nor wish to shut the door on it.", source: "The Promises", page: "p. 83" },
  { text: "We will comprehend the word serenity and we will know peace.", source: "The Promises", page: "p. 83" },
  { text: "No matter how far down the scale we have gone, we will see how our experience can benefit others.", source: "The Promises", page: "p. 84" },
  { text: "Fear of people and of economic insecurity will leave us.", source: "The Promises", page: "p. 84" },
  { text: "We will intuitively know how to handle situations which used to baffle us.", source: "The Promises", page: "p. 84" },
  { text: "We will suddenly realize that God is doing for us what we could not do for ourselves.", source: "The Promises", page: "p. 84" },
  { text: "That feeling of uselessness and self-pity will disappear.", source: "The Promises", page: "p. 84" },
  { text: "We will lose interest in selfish things and gain interest in our fellows.", source: "The Promises", page: "p. 84" },
  { text: "Self-seeking will slip away.", source: "The Promises", page: "p. 84" },
  { text: "Our whole attitude and outlook upon life will change.", source: "The Promises", page: "p. 84" },
  { text: "If we are painstaking about this phase of our development, we will be amazed before we are half way through.", source: "The Promises", page: "p. 83" },
  { text: "Are these extravagant promises? We think not. They are being fulfilled among us — sometimes quickly, sometimes slowly.", source: "The Promises", page: "p. 84" },

  // Chapter 1 — Bill's Story
  { text: "My friend promised when these things were done I would enter upon a new relationship with my Creator; that I would have the elements of a way of living which answered all my problems.", source: "Bill's Story", page: "p. 13" },
  { text: "Simple, but not easy; a price had to be paid. It meant destruction of self-centeredness.", source: "Bill's Story", page: "p. 14" },
  { text: "I was to sit quietly when in doubt, asking only for direction and strength to meet my problems as He would have me.", source: "Bill's Story", page: "p. 13" },
  { text: "There I humbly offered myself to God, as I then understood Him, to do with me as He would. I placed myself unreservedly under His care and direction.", source: "Bill's Story", page: "p. 13" },
  { text: "For the first time, I felt that I really wanted to be honest with someone.", source: "Bill's Story", page: "p. 13" },
  { text: "The real significance of my experience in the Cathedral burst upon me. For a brief moment, I had needed and wanted God. There had been a humble willingness to have Him with me.", source: "Bill's Story", page: "p. 12" },
  { text: "I was soon to be catapulted into what I like to call the fourth dimension of existence.", source: "Bill's Story", page: "p. 8" },
  { text: "Scales of pride and prejudice fell from my eyes. A new world came into view.", source: "Bill's Story", page: "p. 12" },

  // Chapter 2 — There Is a Solution
  { text: "We are people who normally would not mix. But there exists among us a fellowship, a friendliness, and an understanding which is indescribably wonderful.", source: "Big Book", page: "p. 17" },
  { text: "The tremendous fact for every one of us is that we have discovered a common solution.", source: "Big Book", page: "p. 17" },
  { text: "There is a solution. Almost none of us liked the self-searching, the leveling of our pride, the confession of shortcomings which the process requires.", source: "Big Book", page: "p. 25" },
  { text: "The great fact is just this, and nothing less: That we have had deep and effective spiritual experiences which have revolutionized our whole attitude toward life.", source: "Big Book", page: "p. 25" },
  { text: "If a mere code of morals or a better philosophy of life were sufficient to overcome alcoholism, many of us would have recovered long ago.", source: "Big Book", page: "p. 44" },
  { text: "Further on, clear-cut directions are given showing how we recovered.", source: "Big Book", page: "p. 29" },
  { text: "We hope we have made clear the distinction between the alcoholic and the non-alcoholic.", source: "Big Book", page: "p. 31" },
  { text: "We have recovered, and have been given the power to help others.", source: "Big Book", page: "p. 20" },

  // Chapter 3 — More About Alcoholism
  { text: "We are unable, at certain times, to bring into our consciousness with sufficient force the memory of the suffering and humiliation of even a week or a month ago.", source: "Big Book", page: "p. 24" },
  { text: "The fact is that most alcoholics, for reasons yet obscure, have lost the power of choice in drink.", source: "Big Book", page: "p. 24" },
  { text: "Once an alcoholic, always an alcoholic. Commencing to drink after a period of sobriety, we are in a short time as bad as ever.", source: "Big Book", page: "p. 33" },
  { text: "Step over to the other side. You will be amazed how many alcoholics want to recover.", source: "Big Book", page: "p. 19" },
  { text: "The only relief we have to suggest is entire abstinence.", source: "Big Book", page: "p. 34" },
  { text: "We do not like to brand any individual as an alcoholic, but you can quickly diagnose yourself.", source: "Big Book", page: "p. 31" },
  { text: "We know that while the alcoholic keeps away from drink, as he may do for months or years, he reacts much like other men. We are equally positive that once he takes any alcohol whatever into his system, something happens.", source: "Big Book", page: "p. 33" },

  // Chapter 4 — We Agnostics
  { text: "Lack of power, that was our dilemma. We had to find a power by which we could live, and it had to be a Power greater than ourselves.", source: "Big Book", page: "p. 45" },
  { text: "We found that God does not make too hard terms with those who seek Him.", source: "Big Book", page: "p. 46" },
  { text: "When we became alcoholics, crushed by a self-imposed crisis we could not postpone or evade, we had to fearlessly face the proposition that either God is everything or else He is nothing.", source: "Big Book", page: "p. 53" },
  { text: "Do I now believe, or am I even willing to believe, that there is a Power greater than myself? As soon as a man can say that he does believe, or is willing to believe, we emphatically assure him that he is on his way.", source: "Big Book", page: "p. 47" },
  { text: "We needed to ask ourselves but one short question. Do I now believe, or am I even willing to believe, that there is a Power greater than myself?", source: "Big Book", page: "p. 47" },
  { text: "Actually we were fooling ourselves, for deep down in every man, woman, and child, is the fundamental idea of God.", source: "Big Book", page: "p. 55" },
  { text: "We finally saw that faith in some kind of God was a part of our make-up, just as much as the feeling we have for a friend.", source: "Big Book", page: "p. 55" },
  { text: "When, therefore, we speak to you of God, we mean your own conception of God.", source: "Big Book", page: "p. 47" },
  { text: "Willingness, honesty and open mindedness are the essentials of recovery. But these are indispensable.", source: "Big Book", page: "p. 568" },

  // Chapter 5 — How It Works
  { text: "Rarely have we seen a person fail who has thoroughly followed our path.", source: "How It Works", page: "p. 58" },
  { text: "Those who do not recover are people who cannot or will not completely give themselves to this simple program.", source: "How It Works", page: "p. 58" },
  { text: "Remember that we deal with alcohol — cunning, baffling, powerful! Without help it is too much for us.", source: "How It Works", page: "p. 58–59" },
  { text: "But there is One who has all power — that One is God. May you find Him now!", source: "How It Works", page: "p. 59" },
  { text: "Half measures availed us nothing. We stood at the turning point.", source: "How It Works", page: "p. 59" },
  { text: "We thought we could find an easier, softer way. But we could not.", source: "How It Works", page: "p. 58" },
  { text: "Here are the steps we took, which are suggested as a program of recovery.", source: "How It Works", page: "p. 59" },
  { text: "Rarely have we seen a person fail who has thoroughly followed our path. Those who do not recover are people who cannot or will not completely give themselves to this simple program.", source: "How It Works", page: "p. 58" },
  { text: "Some of us have tried to hold on to our old ideas and the result was nil until we let go absolutely.", source: "How It Works", page: "p. 58" },
  { text: "Being convinced, we were at Step Three, which is that we decided to turn our will and our life over to God as we understood Him.", source: "How It Works", page: "p. 60" },
  { text: "Next we launched out on a course of vigorous action, the first step of which is a personal housecleaning.", source: "How It Works", page: "p. 63" },
  { text: "Though our decision was a vital and crucial step, it could have little permanent effect unless at once followed by a strenuous effort to face, and to be rid of, the things in ourselves which had been blocking us.", source: "How It Works", page: "p. 64" },

  // Step work and character defects
  { text: "Selfishness — self-centeredness! That, we think, is the root of our troubles.", source: "Big Book", page: "p. 62" },
  { text: "Above everything, we alcoholics must be rid of this selfishness. We must, or it kills us!", source: "Big Book", page: "p. 62" },
  { text: "First of all, we had to quit playing God. It didn't work.", source: "Big Book", page: "p. 62" },
  { text: "We had to have God's help. This is the how and the why of it.", source: "Big Book", page: "p. 62" },
  { text: "Much of the time we live by instinct and for that reason our lives don't add up.", source: "Big Book", page: "p. 61" },
  { text: "So our troubles, we think, are basically of our own making. They arise out of ourselves.", source: "Big Book", page: "p. 62" },
  { text: "The alcoholic is an extreme example of self-will run riot, though he usually doesn't think so.", source: "Big Book", page: "p. 62" },
  { text: "Driven by a hundred forms of fear, self-delusion, self-seeking, and self-pity, we step on the toes of our fellows.", source: "Big Book", page: "p. 62" },

  // Resentment
  { text: "Resentment is the number one offender. It destroys more alcoholics than anything else.", source: "Big Book", page: "p. 64" },
  { text: "Our liquor was but a symptom. So we had to get down to causes and conditions.", source: "Big Book", page: "p. 64" },
  { text: "If we were to live, we had to be free of anger. The grouch and the brainstorm were not for us.", source: "Big Book", page: "p. 66" },
  { text: "We saw that these resentments must be mastered, but how? We could not wish them away any more than alcohol.", source: "Big Book", page: "p. 66" },
  { text: "We ask God to help us show them the same tolerance, pity, and patience that we would cheerfully grant a sick friend.", source: "Big Book", page: "p. 67" },
  { text: "This is a sick man. How can I be helpful to him? God save me from being angry.", source: "Big Book", page: "p. 67" },
  { text: "It is plain that a life which includes deep resentment leads only to futility and unhappiness.", source: "Big Book", page: "p. 66" },
  { text: "In dealing with resentments, we set them on paper. We listed people, institutions or principles with whom we were angry.", source: "Big Book", page: "p. 64" },

  // Fear
  { text: "We reviewed our fears thoroughly. We put them on paper, even though we had no resentment in connection with them.", source: "Big Book", page: "p. 68" },
  { text: "We never apologize to anyone for depending upon our Creator. We can laugh at those who think spirituality the way of weakness.", source: "Big Book", page: "p. 68" },
  { text: "We asked Him to remove our fear and direct our attention to what He would have us be.", source: "Big Book", page: "p. 68" },
  { text: "For we are now on a different basis; the basis of trusting and relying upon God.", source: "Big Book", page: "p. 68" },
  { text: "The greatest enemies of us alcoholics are resentment, jealousy, envy, frustration, and fear.", source: "Big Book", page: "p. 145" },

  // The Third Step Prayer
  { text: "God, I offer myself to Thee — to build with me and to do with me as Thou wilt. Relieve me of the bondage of self, that I may better do Thy will.", source: "Third Step Prayer", page: "p. 63" },
  { text: "Take away my difficulties, that victory over them may bear witness to those I would help of Thy Power, Thy Love, and Thy Way of life.", source: "Third Step Prayer", page: "p. 63" },
  { text: "May I do Thy will always.", source: "Third Step Prayer", page: "p. 63" },

  // The Seventh Step Prayer
  { text: "My Creator, I am now willing that you should have all of me, good and bad. I pray that you now remove from me every single defect of character which stands in the way of my usefulness to you and my fellows.", source: "Seventh Step Prayer", page: "p. 76" },
  { text: "Grant me strength, as I go out from here, to do your bidding.", source: "Seventh Step Prayer", page: "p. 76" },

  // Chapter 6 — Into Action
  { text: "Faith without works is dead.", source: "Into Action", page: "p. 76" },
  { text: "It works — it really does.", source: "Into Action", page: "p. 88" },
  { text: "We have a way out on which we can absolutely agree, and upon which we can join in brotherly and harmonious action.", source: "Into Action", page: "p. 17" },
  { text: "We must be willing to make amends where we have done harm.", source: "Into Action", page: "p. 69" },
  { text: "Although these reparations take innumerable forms, there are some general principles which we find guiding.", source: "Into Action", page: "p. 79" },
  { text: "We are there to sweep off our side of the street, realizing that nothing worth while can be accomplished until we do so, never trying to tell him what he should do.", source: "Into Action", page: "p. 78" },
  { text: "The question of how to approach the man we hated will arise. It may be he has done us more harm than we have done him.", source: "Into Action", page: "p. 78" },
  { text: "We go to him in a helpful and forgiving spirit, confessing our former ill feeling and expressing our regret.", source: "Into Action", page: "p. 77" },

  // Daily practice
  { text: "On awakening let us think about the twenty-four hours ahead.", source: "Big Book", page: "p. 86" },
  { text: "When we retire at night, we constructively review our day.", source: "Big Book", page: "p. 86" },
  { text: "Love and tolerance of others is our code.", source: "Big Book", page: "p. 84" },
  { text: "We ask especially for freedom from self-will, and are careful to make no request for ourselves only.", source: "Big Book", page: "p. 87" },
  { text: "The spiritual life is not a theory. We have to live it.", source: "Big Book", page: "p. 83" },
  { text: "We have entered the world of the Spirit. Our next function is to grow in understanding and effectiveness.", source: "Big Book", page: "p. 84" },
  { text: "There is action and more action. Faith without works is dead.", source: "Big Book", page: "p. 88" },
  { text: "We are not cured of alcoholism. What we really have is a daily reprieve contingent on the maintenance of our spiritual condition.", source: "Big Book", page: "p. 85" },
  { text: "Every day is a day when we must carry the vision of God's will into all of our activities.", source: "Big Book", page: "p. 85" },
  { text: "We alcoholics are undisciplined. So we let God discipline us in the simple way we have just outlined.", source: "Big Book", page: "p. 88" },
  { text: "We have ceased fighting anything or anyone — even alcohol.", source: "Big Book", page: "p. 84" },
  { text: "We ask God to direct our thinking, especially asking that it be divorced from self-pity, dishonest or self-seeking motives.", source: "Big Book", page: "p. 86" },
  { text: "In thinking about our day we may face indecision. We may not be able to determine which course to take. Here we ask God for inspiration, an intuitive thought or a decision.", source: "Big Book", page: "p. 86" },
  { text: "We usually conclude the period of meditation with a prayer that we be shown all through the day what our next step is to be.", source: "Big Book", page: "p. 87" },

  // Chapter 7 — Working With Others
  { text: "Practical experience shows that nothing will so much insure immunity from drinking as intensive work with other alcoholics.", source: "Working With Others", page: "p. 89" },
  { text: "Carry the message to other alcoholics! You can help when no one else can.", source: "Working With Others", page: "p. 89" },
  { text: "Life will take on new meaning. To watch people recover, to see them help others, to watch loneliness vanish, to see a fellowship grow up about you, to have a host of friends — this is an experience you must not miss.", source: "Working With Others", page: "p. 89" },
  { text: "We find it a waste of time to keep chasing a man who cannot or will not work with you.", source: "Working With Others", page: "p. 96" },
  { text: "Never talk down to an alcoholic from any moral or spiritual hilltop; simply lay out the kit of spiritual tools for his inspection.", source: "Working With Others", page: "p. 95" },
  { text: "If he thinks he can do the job in some other way, or prefers some other spiritual approach, encourage him to follow his own conscience.", source: "Working With Others", page: "p. 95" },
  { text: "Be careful not to brand him as an alcoholic. Let him draw his own conclusion.", source: "Working With Others", page: "p. 92" },
  { text: "You are not the only one it helps to keep another keep sober. It helps you too.", source: "Working With Others", page: "p. 89" },
  { text: "Burn the idea into the consciousness of every man that he can get well regardless of anyone.", source: "Working With Others", page: "p. 98" },
  { text: "Your job now is to be at the place where you may be of maximum helpfulness to others.", source: "Working With Others", page: "p. 102" },

  // Chapter 8 — To Wives
  { text: "The first thing apparent to nearly all the family of an alcoholic is that he is mentally and physically ill.", source: "Big Book", page: "p. 122" },
  { text: "Let go of the idea that drinking is caused by the behavior of others around the alcoholic.", source: "Big Book", page: "p. 122" },
  { text: "Patience and good temper are most necessary.", source: "Big Book", page: "p. 119" },
  { text: "The alcoholic is like a tornado roaring his way through the lives of others.", source: "Big Book", page: "p. 82" },

  // Chapter 9 — The Family Afterward
  { text: "Cessation of drinking is but the beginning of recovery.", source: "Big Book", page: "p. 124" },
  { text: "Everybody likes a man who is not afraid to admit fault and correct it.", source: "Big Book", page: "p. 125" },
  { text: "The alcoholic may find it hard to re-establish friendly relations with his children.", source: "Big Book", page: "p. 134" },
  { text: "We think the family ought to be entirely honest with the alcoholic about his past troubles.", source: "Big Book", page: "p. 124" },
  { text: "The family of an alcoholic longs for the return of happiness and security. They remember when father was romantic, thoughtful, and successful.", source: "Big Book", page: "p. 127" },

  // Chapter 10 — To Employers
  { text: "The greatest enemies of us alcoholics are resentment, jealousy, envy, frustration, and fear.", source: "Big Book", page: "p. 145" },
  { text: "We have been speaking to you of serious, sometimes tragic things. We hope we have made clear the distinction between the alcoholic and the non-alcoholic.", source: "Big Book", page: "p. 139" },
  { text: "If you desire to help it might be well to disregard your drinking companions for a few months.", source: "Big Book", page: "p. 100" },
  { text: "We think it dangerous if he rushes headlong at his economic problem.", source: "Big Book", page: "p. 130" },

  // Chapter 11 — A Vision for You
  { text: "Abandon yourself to God as you understand God. Admit your faults to Him and to your fellows. Clear away the wreckage of your past. Give freely of what you find and join us.", source: "A Vision for You", page: "p. 164" },
  { text: "We shall be with you in the Fellowship of the Spirit, and you will surely meet some of us as you trudge the Road of Happy Destiny.", source: "A Vision for You", page: "p. 164" },
  { text: "May God bless you and keep you — until then.", source: "A Vision for You", page: "p. 164" },
  { text: "Particularly was it wonderful that seemingly hopeless cases like ours should be able to recover, much less to help others.", source: "A Vision for You", page: "p. 154" },
  { text: "So we think cheerfulness and laughter make for usefulness. Outsiders are sometimes shocked when we burst into merriment over a seemingly tragic experience out of the past.", source: "A Vision for You", page: "p. 132" },
  { text: "The most satisfactory years of your existence lie ahead.", source: "A Vision for You", page: "p. 152" },
  { text: "Showing others who suffer how we were given help is the very thing which makes life seem so worth while to us now.", source: "A Vision for You", page: "p. 124" },
  { text: "We are sure God wants us to be happy, joyous, and free.", source: "A Vision for You", page: "p. 133" },
  { text: "We have come to believe He would like us to keep our heads in the clouds with Him, but that our feet ought to be firmly planted on earth.", source: "A Vision for You", page: "p. 130" },
  { text: "Our very lives, as ex-problem drinkers, depend upon our constant thought of others and how we may help meet their needs.", source: "A Vision for You", page: "p. 20" },

  // Spiritual awakening & growth
  { text: "The spiritual awakening is the objective of Step Twelve.", source: "Big Book", page: "p. 570" },
  { text: "For most of us, awareness of our spiritual need brings about a genuine spiritual experience.", source: "Big Book", page: "p. 569" },
  { text: "Most emphatically we wish to say that any alcoholic capable of honestly facing his problems in the light of our experience can recover, provided he does not close his mind to all spiritual concepts.", source: "Big Book", page: "p. 568" },
  { text: "We find that no one need have difficulty with the spirituality of the program. Willingness, honesty and open mindedness are the essentials of recovery.", source: "Big Book", page: "p. 568" },
  { text: "With few exceptions our members find that they have tapped an unsuspected inner resource which they presently identify with their own conception of a Power greater than themselves.", source: "Big Book", page: "p. 567" },
  { text: "The central fact of our lives today is the absolute certainty that our Creator has entered into our hearts and lives in a way which is indeed miraculous.", source: "Big Book", page: "p. 25" },

  // Prayer and meditation
  { text: "Step Eleven suggests prayer and meditation.", source: "Big Book", page: "p. 85" },
  { text: "Prayer is the raising of the heart and mind to God — and in this sense it includes meditation.", source: "Big Book", page: "p. 85" },
  { text: "We shouldn't be shy on this matter of prayer. Better men than we are using it constantly.", source: "Big Book", page: "p. 85" },
  { text: "It has been well said that almost the only scoffers at prayer are those who never tried it enough.", source: "Big Book", page: "p. 85" },
  { text: "As we go through the day we pause, when agitated or doubtful, and ask for the right thought or action.", source: "Big Book", page: "p. 87" },
  { text: "We are then in much less danger of excitement, fear, anger, worry, self-pity, or foolish decisions.", source: "Big Book", page: "p. 88" },
  { text: "We continue to watch for selfishness, dishonesty, resentment, and fear.", source: "Big Book", page: "p. 84" },

  // Honesty and humility
  { text: "We must be entirely honest with somebody if we expect to live long or happily in this world.", source: "Big Book", page: "p. 74" },
  { text: "Nothing pays off like restraint of tongue and pen.", source: "Big Book", page: "p. 91" },
  { text: "We have tried to be honest about our defects and are willing to have them removed.", source: "Big Book", page: "p. 75" },
  { text: "Our admissions of personal powerlessness finally turn out to be firm bedrock upon which happy and purposeful lives may be built.", source: "Big Book", page: "p. 30" },
  { text: "We are not fighting it, neither are we avoiding temptation. We feel as though we had been placed in a position of neutrality — safe and protected.", source: "Big Book", page: "p. 84" },
  { text: "We pocket our pride and go to it, illuminating every twist of character, every dark cranny of the past.", source: "Big Book", page: "p. 75" },

  // Service and fellowship
  { text: "The sharing of mutual problems and experiences has deeper value than most of us realize.", source: "Big Book", page: "p. 17" },
  { text: "Helping others is the foundation stone of your recovery.", source: "Big Book", page: "p. 97" },
  { text: "We are sure God wants us to be happy, joyous, and free. We cannot subscribe to the belief that this life is a vale of tears.", source: "Big Book", page: "p. 133" },
  { text: "We have found much of heaven and we have been rocketed into a fourth dimension of existence of which we had not even dreamed.", source: "Big Book", page: "p. 25" },
  { text: "The fellowship of Alcoholics Anonymous has spread, one alcoholic talking to the next.", source: "Big Book", page: "p. 163" },
  { text: "Each individual, in the personal stories, describes in his own language and from his own point of view the way he established his relationship with God.", source: "Big Book", page: "p. 29" },

  // Acceptance
  { text: "And acceptance is the answer to all my problems today. When I am disturbed, it is because I find some person, place, thing, or situation — some fact of my life — unacceptable to me.", source: "Big Book", page: "p. 417" },
  { text: "I need to concentrate not so much on what needs to be changed in the world as on what needs to be changed in me and in my attitudes.", source: "Big Book", page: "p. 417" },
  { text: "Nothing, absolutely nothing, happens in God's world by mistake.", source: "Big Book", page: "p. 417" },
  { text: "Unless I accept life completely on life's terms, I cannot be happy.", source: "Big Book", page: "p. 417" },
  { text: "I cannot change the nature of the alcoholic or of alcoholism, but by working on my own character, I can improve my chances.", source: "Big Book", page: "p. 568" },

  // Misc wisdom
  { text: "We have found that God does not make too hard terms with those who seek Him.", source: "Big Book", page: "p. 46" },
  { text: "We asked His protection and care with complete abandon.", source: "Big Book", page: "p. 59" },
  { text: "He has come to all who have honestly sought Him.", source: "Big Book", page: "p. 57" },
  { text: "When we drew near to Him He disclosed Himself to us!", source: "Big Book", page: "p. 57" },
  { text: "There is God, our Father, who very simply says, I am waiting for you to do my will.", source: "Big Book", page: "p. 158" },
  { text: "Much has already been said about receiving strength, inspiration, and direction from Him who has all knowledge and power.", source: "Big Book", page: "p. 85" },
  { text: "Where does the horizon of the possible begin?", source: "Big Book", page: "p. 163" },
  { text: "The age of miracles is still with us. Our own recovery proves that!", source: "Big Book", page: "p. 153" },
  { text: "See to it that your relationship with Him is right, and great events will come to pass for you and countless others.", source: "Big Book", page: "p. 164" },
  { text: "Your Heavenly Father will never let you down!", source: "Big Book", page: "p. 181" },
  { text: "We have found a way up and out.", source: "Big Book", page: "p. 162" },
  { text: "We feel we are on the Broad Highway, walking hand in hand with the Spirit of the Universe.", source: "Big Book", page: "p. 75" },
  { text: "We have not even sworn off. Instead, the problem has been removed. It does not exist for us.", source: "Big Book", page: "p. 85" },
  { text: "We are going to know a new freedom and a new happiness... We will suddenly realize that God is doing for us what we could not do for ourselves.", source: "The Promises", page: "p. 83–84" },

  // The 12 Steps
  { text: "Step One: We admitted we were powerless over alcohol — that our lives had become unmanageable.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Two: Came to believe that a Power greater than ourselves could restore us to sanity.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Three: Made a decision to turn our will and our lives over to the care of God as we understood Him.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Four: Made a searching and fearless moral inventory of ourselves.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Five: Admitted to God, to ourselves, and to another human being the exact nature of our wrongs.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Six: Were entirely ready to have God remove all these defects of character.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Seven: Humbly asked Him to remove our shortcomings.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Eight: Made a list of all persons we had harmed, and became willing to make amends to them all.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Nine: Made direct amends to such people wherever possible, except when to do so would injure them or others.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Ten: Continued to take personal inventory and when we were wrong promptly admitted it.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Eleven: Sought through prayer and meditation to improve our conscious contact with God as we understood Him, praying only for knowledge of His will for us and the power to carry that out.", source: "The 12 Steps", page: "p. 59" },
  { text: "Step Twelve: Having had a spiritual awakening as the result of these steps, we tried to carry this message to alcoholics, and to practice these principles in all our affairs.", source: "The 12 Steps", page: "p. 60" },

  // The 12 Traditions
  { text: "Tradition One: Our common welfare should come first; personal recovery depends upon AA unity.", source: "The 12 Traditions", page: "p. 562" },
  { text: "Tradition Two: For our group purpose there is but one ultimate authority — a loving God as He may express Himself in our group conscience.", source: "The 12 Traditions", page: "p. 562" },
  { text: "Tradition Three: The only requirement for AA membership is a desire to stop drinking.", source: "The 12 Traditions", page: "p. 562" },
  { text: "Tradition Four: Each group should be autonomous except in matters affecting other groups or AA as a whole.", source: "The 12 Traditions", page: "p. 562" },
  { text: "Tradition Five: Each group has but one primary purpose — to carry its message to the alcoholic who still suffers.", source: "The 12 Traditions", page: "p. 563" },
  { text: "Tradition Six: An AA group ought never endorse, finance, or lend the AA name to any related facility or outside enterprise.", source: "The 12 Traditions", page: "p. 563" },
  { text: "Tradition Seven: Every AA group ought to be fully self-supporting, declining outside contributions.", source: "The 12 Traditions", page: "p. 563" },
  { text: "Tradition Eight: Alcoholics Anonymous should remain forever nonprofessional, but our service centers may employ special workers.", source: "The 12 Traditions", page: "p. 563" },
  { text: "Tradition Nine: AA, as such, ought never be organized; but we may create service boards or committees directly responsible to those they serve.", source: "The 12 Traditions", page: "p. 563" },
  { text: "Tradition Ten: Alcoholics Anonymous has no opinion on outside issues; hence the AA name ought never be drawn into public controversy.", source: "The 12 Traditions", page: "p. 564" },
  { text: "Tradition Eleven: Our public relations policy is based on attraction rather than promotion; we need always maintain personal anonymity at the level of press, radio, and films.", source: "The 12 Traditions", page: "p. 564" },
  { text: "Tradition Twelve: Anonymity is the spiritual foundation of all our traditions, ever reminding us to place principles before personalities.", source: "The 12 Traditions", page: "p. 564" },

  // Slogans and prayers
  { text: "I am responsible. When anyone, anywhere, reaches out for help, I want the hand of AA always to be there. And for that: I am responsible.", source: "AA Responsibility Statement", page: "" },
  { text: "God grant me the serenity to accept the things I cannot change, courage to change the things I can, and wisdom to know the difference.", source: "The Serenity Prayer", page: "" },
  { text: "Just for today I will try to live through this day only, and not tackle all my problems at once.", source: "Just For Today", page: "" },
  { text: "Just for today I will be happy. Most folks are as happy as they make up their minds to be.", source: "Just For Today", page: "" },
  { text: "Just for today I will try to strengthen my mind. I will study. I will learn something useful.", source: "Just For Today", page: "" },
  { text: "Just for today I will do somebody a good turn and not get found out.", source: "Just For Today", page: "" },
  { text: "Just for today I will not show anyone that my feelings are hurt; they may be hurt, but today I will not show it.", source: "Just For Today", page: "" },
  { text: "Keep it simple.", source: "AA Slogan", page: "" },
  { text: "One day at a time.", source: "AA Slogan", page: "" },
  { text: "Let go and let God.", source: "AA Slogan", page: "" },
  { text: "First things first.", source: "AA Slogan", page: "" },
  { text: "Easy does it.", source: "AA Slogan", page: "" },
  { text: "This too shall pass.", source: "AA Slogan", page: "" },
  { text: "Progress, not perfection.", source: "AA Slogan", page: "" },
  { text: "Live and let live.", source: "AA Slogan", page: "" },

  // Twelve Steps and Twelve Traditions (12 & 12)
  { text: "We learned that we had to fully concede to our innermost selves that we were alcoholics. This is the first step in recovery.", source: "12 & 12", page: "Step One" },
  { text: "Only through utter defeat are we able to take our first steps toward liberation and strength.", source: "12 & 12", page: "Step One" },
  { text: "Every AA has had his own near-fatal encounter with the juggernaut of self-will, and has suffered enough to be willing to change.", source: "12 & 12", page: "Step One" },
  { text: "Sanity is defined as soundness of mind. None of us would deny that we possessed a tremendous urge to re-experience the joys of drinking.", source: "12 & 12", page: "Step Two" },
  { text: "We needed to ask ourselves but one short question: Do I now believe, or am I even willing to believe, that there is a Power greater than myself?", source: "12 & 12", page: "Step Two" },
  { text: "You can, if you wish, make AA itself your higher power. Here are thousands of men and women who have the same problem you do.", source: "12 & 12", page: "Step Two" },
  { text: "The more we become willing to depend upon a Higher Power, the more independent we actually are.", source: "12 & 12", page: "Step Three" },
  { text: "Man is supposed to be the masterpiece of creation. God made him and gave him free will. But free will must be exercised very carefully.", source: "12 & 12", page: "Step Three" },
  { text: "It is when we try to make our will conform with God's that we begin to use it rightly.", source: "12 & 12", page: "Step Three" },
  { text: "A life lived in accord with these principles requires a thorough examination of conscience and the willingness to be scrupulously honest.", source: "12 & 12", page: "Step Four" },
  { text: "We have found that the truth about ourselves — the self-searching — is absolutely necessary before we can right our lives.", source: "12 & 12", page: "Step Four" },
  { text: "We reviewed our own conduct over the years past. Where had we been selfish, dishonest, or inconsiderate?", source: "12 & 12", page: "Step Four" },
  { text: "Instincts on rampage balk at investigation. The fearless and thorough inventory is certain to reveal the deep sources of trouble.", source: "12 & 12", page: "Step Four" },
  { text: "All of AA's Twelve Steps ask us to go contrary to our natural desires. They all deflate our egos.", source: "12 & 12", page: "Step Five" },
  { text: "When we reached Step Five we learned we had to be honest with somebody. The results were immediate and gratifying.", source: "12 & 12", page: "Step Five" },
  { text: "Admitted to God, to ourselves, and to another human being the exact nature of our wrongs. These words are perhaps the hardest to say.", source: "12 & 12", page: "Step Five" },
  { text: "Step Six is AA's way of saying that we are willing to have God remove all our defects of character.", source: "12 & 12", page: "Step Six" },
  { text: "No one wants to be angry, but who doesn't want to be free of fear? We discover that we can move toward spiritual health.", source: "12 & 12", page: "Step Six" },
  { text: "Character defects have served a purpose. But now the time has come to let them go.", source: "12 & 12", page: "Step Six" },
  { text: "The whole emphasis of Step Seven is on humility. It is really saying to us that we ought to be willing to try humility in seeking the removal of our shortcomings.", source: "12 & 12", page: "Step Seven" },
  { text: "Humility, as a word and as an ideal, has a very bad time of it in our world. Humility is not a thing to be desired for its own sake. It is the means of grace.", source: "12 & 12", page: "Step Seven" },
  { text: "Since Step Seven is the first of the Steps dealing with humility, it deserves a closer look.", source: "12 & 12", page: "Step Seven" },
  { text: "Step Eight: Made a list of all persons we had harmed, and became willing to make amends to them all. This is the beginning of the end of isolation from our fellows.", source: "12 & 12", page: "Step Eight" },
  { text: "Learning how to live in the greatest peace, partnership, and brotherhood with all men and women, of whatever description, is a moving and fascinating adventure.", source: "12 & 12", page: "Step Eight" },
  { text: "We avoid hysterical thinking or advice. Think before you act. Be willing to be self-examining.", source: "12 & 12", page: "Step Nine" },
  { text: "A remorseful mumbling that we are sorry won't fill the bill at all. We ought to sit down with the person we have wronged and acknowledge our fault plainly.", source: "12 & 12", page: "Step Nine" },
  { text: "Good judgment, careful timing, courage, and prudence — these are the qualities we shall need when we take Step Nine.", source: "12 & 12", page: "Step Nine" },
  { text: "Step Ten suggests we continue to take personal inventory and continue to set right any new mistakes as we go along.", source: "12 & 12", page: "Step Ten" },
  { text: "Nothing pays off like restraint of tongue and pen. We must avoid quick-tempered criticism and furious, power-driven argument.", source: "12 & 12", page: "Step Ten" },
  { text: "It is a spiritual axiom that every time we are disturbed, no matter what the cause, there is something wrong with us.", source: "12 & 12", page: "Step Ten" },
  { text: "When we are wrong, we promptly admit it. When we are right, we want to avoid the temptation of becoming a victim of pride.", source: "12 & 12", page: "Step Ten" },
  { text: "Step Eleven: Sought through prayer and meditation to improve our conscious contact with God as we understood Him.", source: "12 & 12", page: "Step Eleven" },
  { text: "As we go through the day we pause, when agitated or doubtful, and ask for the right thought or action.", source: "12 & 12", page: "Step Eleven" },
  { text: "We alcoholics have found that we can be praying and meditating at nearly any time. Step Eleven is the practice of these principles.", source: "12 & 12", page: "Step Eleven" },
  { text: "Prayer is the raising of the heart and mind to God — and in this sense it includes meditation.", source: "12 & 12", page: "Step Eleven" },
  { text: "The joy of living is the theme of AA's Twelfth Step, and action is its key word.", source: "12 & 12", page: "Step Twelve" },
  { text: "Practical experience shows that nothing will so much insure immunity from drinking as intensive work with other alcoholics.", source: "12 & 12", page: "Step Twelve" },
  { text: "The wonderful energy that once went into drinking now finds a new and much better use.", source: "12 & 12", page: "Step Twelve" },
  { text: "We feel that elimination of our drinking is but a beginning. A much more important demonstration of our principles lies before us in our respective homes, occupations, and affairs.", source: "12 & 12", page: "Step Twelve" },
  { text: "Love and tolerance of others is our code. And we have found that when we are in the spirit of these principles, we are happy.", source: "12 & 12", page: "Step Twelve" },

  // 12 & 12 — Traditions
  { text: "The unity of Alcoholics Anonymous is the most cherished quality our Society has.", source: "12 & 12", page: "Tradition One" },
  { text: "AA has no human government. God's will, expressed in the voice of our group conscience, is the sole authority.", source: "12 & 12", page: "Tradition Two" },
  { text: "Any two or three alcoholics gathered together for sobriety may call themselves an AA group, provided that, as a group, they have no other affiliation.", source: "12 & 12", page: "Tradition Three" },
  { text: "The only requirement for AA membership is a desire to stop drinking. We don't want to erect barriers between ourselves and the alcoholic who still suffers.", source: "12 & 12", page: "Tradition Three" },
  { text: "Each AA group needs the least possible organization. Rotating leadership is the best. The service boards or committees serve the group.", source: "12 & 12", page: "Tradition Nine" },
  { text: "Our leaders do not govern; they serve. Ours is a spirituality of service, not of prestige or power.", source: "12 & 12", page: "Tradition Two" },
  { text: "Anonymity is the spiritual foundation of all our Traditions. It is the greatest protection our Society has.", source: "12 & 12", page: "Tradition Twelve" },
  { text: "Placing principles before personalities is a very large order. It means avoiding the kind of group hero-worship that might otherwise occur.", source: "12 & 12", page: "Tradition Twelve" },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=UnifrakturMaguntia&family=IM+Fell+English:ital@0;1&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }

@keyframes float {
  0%   { transform: translateX(0) translateY(0px); }
  50%  { transform: translateX(0) translateY(-7px); }
  100% { transform: translateX(0) translateY(0px); }
}
@keyframes float-entry {
  0%   { transform: translateY(0px); }
  100% { transform: translateY(-7px); }
}
@keyframes shake {
  0%   { transform: translateX(0) translateY(0) rotate(0deg); }
  10%  { transform: translateX(-8px) translateY(-2px) rotate(-3deg); }
  20%  { transform: translateX(8px) translateY(2px) rotate(3deg); }
  30%  { transform: translateX(-10px) translateY(-3px) rotate(-4deg); }
  40%  { transform: translateX(10px) translateY(3px) rotate(4deg); }
  50%  { transform: translateX(-7px) translateY(-2px) rotate(-2.5deg); }
  60%  { transform: translateX(5px) translateY(1px) rotate(2deg); }
  70%  { transform: translateX(-3px) translateY(-1px) rotate(-1deg); }
  80%  { transform: translateX(2px) translateY(0.5px) rotate(0.5deg); }
  90%  { transform: translateX(-0.5px) translateY(0) rotate(-0.2deg); }
  100% { transform: translateX(0) translateY(0) rotate(0deg); }
}
@keyframes glow-pulse {
  0%,100% { box-shadow: 0 0 40px 8px rgba(197,158,42,0.45), 0 0 80px 16px rgba(197,158,42,0.18), inset 0 0 40px rgba(0,0,0,0.55); }
  50%     { box-shadow: 0 0 65px 16px rgba(197,158,42,0.65), 0 0 120px 28px rgba(197,158,42,0.28), inset 0 0 40px rgba(0,0,0,0.55); }
}
@keyframes shimmer {
  0% { background-position: -300% center; }
  100% { background-position: 300% center; }
}
@keyframes reveal-quote {
  0%   { opacity: 0;   filter: blur(14px); }
  25%  { opacity: 0.2; filter: blur(9px);  }
  55%  { opacity: 0.6; filter: blur(4px);  }
  80%  { opacity: 0.9; filter: blur(1px);  }
  100% { opacity: 1;   filter: blur(0px);  }
}
@keyframes smoke-drift {
  0%   { transform: translateY(0px) translateX(0px) rotate(0deg); }
  25%  { transform: translateY(-2.5px) translateX(0.8px) rotate(0.3deg); }
  50%  { transform: translateY(-3px) translateX(-0.5px) rotate(-0.2deg); }
  75%  { transform: translateY(-1.5px) translateX(0.4px) rotate(0.1deg); }
  100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
}
@keyframes wisp {
  0%,100% { opacity: 0.04; transform: translateY(0) scaleX(1); }
  50%     { opacity: 0.10; transform: translateY(-4px) scaleX(1.08); }
}
@keyframes magnify-in {
  0%   { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes triangle-portal {
  0%   { transform: translate(-50%, -50%) rotate(0deg);   opacity: 1; }
  45%  { transform: translate(-50%, -50%) rotate(162deg); opacity: 1; }
  58%  { transform: translate(-50%, -50%) rotate(209deg); opacity: 0.85; }
  70%  { transform: translate(-50%, -50%) rotate(252deg); opacity: 0.65; }
  80%  { transform: translate(-50%, -50%) rotate(288deg); opacity: 0.4; }
  90%  { transform: translate(-50%, -50%) rotate(324deg); opacity: 0.15; }
  100% { transform: translate(-50%, -50%) rotate(360deg); opacity: 0; }
}
@keyframes triangle-glow {
  0%,100% { filter: drop-shadow(0 0 4px rgba(197,158,42,0.5)); }
  50%     { filter: drop-shadow(0 0 12px rgba(197,158,42,0.9)) drop-shadow(0 0 20px rgba(255,220,80,0.5)); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes ripple-out {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(2.2); opacity: 0; }
}
@keyframes twinkle {
  0%,100% { opacity: 0.15; }
  50% { opacity: 0.7; }
}
`;

const STAR_DATA = Array.from({ length: 48 }, (_, i) => ({
  left: `${(i * 37.3 + 11) % 100}%`,
  top: `${(i * 23.7 + 7) % 100}%`,
  size: 1 + (i % 3),
  delay: `${(i * 0.41) % 5}s`,
  dur: `${2.5 + (i % 3)}s`,
}));

export default function MagicAABall() {
  const [quote, setQuote] = useState(null);
  const [animState, setAnimState] = useState("idle");
  const [ripple, setRipple] = useState(false);
  const [motionPermission, setMotionPermission] = useState("unknown");
  const [magnified, setMagnified] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [dailyMode, setDailyMode] = useState(false);
  const lastShake = useRef(0);
  const lastAccel = useRef({ x: 0, y: 0, z: 0 });

  // Get daily quote — same one all day based on date
  const getDailyQuote = useCallback(() => {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    return QUOTES[dayOfYear % QUOTES.length];
  }, []);

  // ── SOUNDS ──────────────────────────────────────────────────────────────
  const audioCtxRef = useRef(null);
  const humNodesRef = useRef([]);

  const getAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }, []);

  // 1 — ambient low hum (starts on load, loops)
  const startHum = useCallback(() => {
    try {
      const c = getAudioCtx();
      const now = c.currentTime;
      humNodesRef.current.forEach(n => { try { n.stop(); } catch(e){} });
      humNodesRef.current = [];
      [55, 110, 82.5].forEach((freq, i) => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        const lfo = c.createOscillator();
        const lfoGain = c.createGain();
        osc.type = "sine"; osc.frequency.value = freq;
        lfo.frequency.value = 0.15 + i * 0.05;
        lfoGain.gain.value = 1.5;
        lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(i === 0 ? 0.20 : 0.08, now + 3);
        osc.connect(gain); gain.connect(c.destination);
        osc.start(now); lfo.start(now);
        humNodesRef.current.push(osc, lfo);
      });
    } catch(e) {}
  }, [getAudioCtx]);

  // 2 — throb when passage appears
  const playThrob = useCallback(() => {
    try {
      const c = getAudioCtx();
      const now = c.currentTime;
      const filter = c.createBiquadFilter();
      filter.type = "lowpass"; filter.frequency.value = 400; filter.Q.value = 8;
      [{ f: 80, g: 0.30 }, { f: 40, g: 0.20 }].forEach(({ f, g }) => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sine"; osc.frequency.value = f;
        [0, 0.65, 1.25].forEach(t => {
          gain.gain.setValueAtTime(0, now + t);
          gain.gain.linearRampToValueAtTime(g, now + t + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.55);
        });
        osc.connect(filter); filter.connect(gain); gain.connect(c.destination);
        osc.start(now); osc.stop(now + 2.2);
      });
    } catch(e) {}
  }, [getAudioCtx]);

  // 3 — voice being shaken
  const playShaken = useCallback(() => {
    try {
      const c = getAudioCtx();
      const now = c.currentTime;
      const formants = [
        { freq: 800,  bw: 80,  gain: 0.5 },
        { freq: 1200, bw: 100, gain: 0.3 },
        { freq: 2600, bw: 180, gain: 0.15 },
      ];
      const glottal = c.createOscillator();
      glottal.type = "sawtooth"; glottal.frequency.setValueAtTime(180, now);
      const pitchLfo = c.createOscillator();
      const pitchLfoGain = c.createGain();
      pitchLfo.frequency.value = 8;
      pitchLfoGain.gain.setValueAtTime(0, now);
      pitchLfoGain.gain.linearRampToValueAtTime(18, now + 0.1);
      pitchLfoGain.gain.linearRampToValueAtTime(22, now + 0.5);
      pitchLfoGain.gain.linearRampToValueAtTime(8, now + 1.0);
      pitchLfoGain.gain.linearRampToValueAtTime(0, now + 1.4);
      pitchLfo.connect(pitchLfoGain); pitchLfoGain.connect(glottal.frequency);
      const masterGain = c.createGain();
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.linearRampToValueAtTime(0.12, now + 0.18);
      masterGain.gain.linearRampToValueAtTime(0.09, now + 0.8);
      masterGain.gain.linearRampToValueAtTime(0.0, now + 1.5);
      const ampLfo = c.createOscillator();
      const ampLfoGain = c.createGain();
      ampLfo.frequency.value = 8;
      ampLfoGain.gain.setValueAtTime(0, now);
      ampLfoGain.gain.linearRampToValueAtTime(0.1, now + 0.2);
      ampLfoGain.gain.linearRampToValueAtTime(0.05, now + 1.0);
      ampLfoGain.gain.linearRampToValueAtTime(0, now + 1.4);
      ampLfo.connect(ampLfoGain); ampLfoGain.connect(masterGain.gain);
      formants.forEach(({ freq, bw, gain }) => {
        const filter = c.createBiquadFilter();
        filter.type = "bandpass"; filter.frequency.value = freq; filter.Q.value = freq / bw;
        const fGain = c.createGain(); fGain.gain.value = gain;
        glottal.connect(filter); filter.connect(fGain); fGain.connect(masterGain);
      });
      masterGain.connect(c.destination);
      glottal.start(now); glottal.stop(now + 1.6);
      pitchLfo.start(now); pitchLfo.stop(now + 1.6);
      ampLfo.start(now); ampLfo.stop(now + 1.6);
    } catch(e) {}
  }, [getAudioCtx]);

  // 4 — soft paper leafing
  const playPages = useCallback(() => {
    try {
      const c = getAudioCtx();
      const now = c.currentTime;
      const numPages = 12;
      for (let i = 0; i < numPages; i++) {
        const norm = i / (numPages - 1);
        const t = now + norm * 3.0;
        const dur = 0.18 + Math.random() * 0.10;
        const bufLen = Math.floor(c.sampleRate * dur);
        const buf = c.createBuffer(1, bufLen, c.sampleRate);
        const data = buf.getChannelData(0);
        for (let j = 0; j < bufLen; j++) {
          const attack = Math.min(1, j / (bufLen * 0.30));
          const decay = Math.pow(Math.max(0, 1 - j / bufLen), 0.9);
          data[j] = (Math.random() * 2 - 1) * attack * decay;
        }
        const src = c.createBufferSource();
        src.buffer = buf;
        const locut = c.createBiquadFilter();
        locut.type = "highpass"; locut.frequency.value = 700;
        const hicut = c.createBiquadFilter();
        hicut.type = "lowpass"; hicut.frequency.value = 5500;
        const mid = c.createBiquadFilter();
        mid.type = "peaking"; mid.frequency.value = 1400; mid.gain.value = 4; mid.Q.value = 0.7;
        const gain = c.createGain();
        gain.gain.value = 0.09 + Math.random() * 0.04;
        src.connect(locut); locut.connect(hicut); hicut.connect(mid); mid.connect(gain);
        gain.connect(c.destination);
        src.start(Math.max(now, t));
      }
    } catch(e) {}
  }, [getAudioCtx]);

  const humStarted = useRef(false);
  const ensureHum = useCallback(() => {
    if (!humStarted.current) { humStarted.current = true; startHum(); }
  }, [startHum]);

  // Prime AudioContext on first touch so shake can trigger audio
  useEffect(() => {
    const prime = () => {
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (!humStarted.current) {
          humStarted.current = true;
          startHum();
        }
      } catch(e) {}
      window.removeEventListener("touchstart", prime);
      window.removeEventListener("click", prime);
    };
    window.addEventListener("touchstart", prime, { passive: true });
    window.addEventListener("click", prime);
    return () => {
      window.removeEventListener("touchstart", prime);
      window.removeEventListener("click", prime);
    };
  }, [startHum]);
  // ────────────────────────────────────────────────────────────────────────

  // Haptic feedback — works on Android via vibrate, iOS via AudioContext
  const triggerHaptic = useCallback(() => {
    // Android
    if (navigator.vibrate) {
      navigator.vibrate([40, 30, 40]);
    }
    // iOS — short silent audio pulse triggers taptic engine on some devices
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  }, []);

  // Request iOS motion permission on first tap
  const requestMotionPermission = useCallback(async () => {
    if (typeof DeviceMotionEvent !== "undefined" &&
        typeof DeviceMotionEvent.requestPermission === "function") {
      try {
        const result = await DeviceMotionEvent.requestPermission();
        setMotionPermission(result);
      } catch (e) {
        setMotionPermission("denied");
      }
    } else {
      // Android or desktop — no permission needed
      setMotionPermission("granted");
    }
  }, []);

  // Ask for permission as soon as app loads
  useEffect(() => {
    if (typeof DeviceMotionEvent !== "undefined" &&
        typeof DeviceMotionEvent.requestPermission === "function") {
      // iOS 13+ — always needs explicit permission request
      setMotionPermission("needs-request");
    } else if (typeof DeviceMotionEvent !== "undefined") {
      // Android / older iOS — no permission needed, just start listening
      setMotionPermission("granted");
    } else {
      // Desktop
      setMotionPermission("granted");
    }
  }, []);

  const triggerReveal = useCallback(() => {
    if (animState === "shaking") return;
    if (motionPermission === "needs-request") {
      requestMotionPermission();
    }
    ensureHum();
    setAnimState("shaking");
    setShakeKey(k => k + 1);
    setQuote(null);
    setRipple(true);
    triggerHaptic();
    playShaken();   // 3 — voice being shaken
    setTimeout(() => setRipple(false), 700);
    setTimeout(() => {
      const q = dailyMode
        ? getDailyQuote()
        : QUOTES[Math.floor(Math.random() * QUOTES.length)];
      setQuote(q);
      setAnimState("idle");
      playThrob();  // 2 — throb as passage appears
    }, 1600);
  }, [animState, motionPermission, requestMotionPermission, triggerHaptic, dailyMode, getDailyQuote, ensureHum, playShaken, playThrob]);

  useEffect(() => {
    const onMotion = (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      const { x = 0, y = 0, z = 0 } = a;
      const prev = lastAccel.current;
      const delta = Math.abs(x - prev.x) + Math.abs(y - prev.y) + Math.abs(z - prev.z);
      lastAccel.current = { x, y, z };
      const now = Date.now();
      if (delta > 20 && now - lastShake.current > 2200) {
        lastShake.current = now;
        triggerReveal();
      }
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [triggerReveal]);

  const ballAnim = animState === "shaking"
    ? "shake 0.75s ease-in-out"
    : "float 5s ease-in-out infinite";

  // Permission splash screen
  if (motionPermission === "needs-request") {
    return (
      <>
        <style>{css}</style>
        <div style={{
          minHeight: "100vh",
          background: "radial-gradient(ellipse at 60% 20%, #1c1408 0%, #0a0800 55%, #000 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 32px",
          gap: "32px",
          fontFamily: "'Cinzel', serif",
        }}>
          {/* Stars */}
          {STAR_DATA.map((s, i) => (
            <div key={i} style={{
              position: "absolute",
              left: s.left, top: s.top,
              width: s.size, height: s.size,
              borderRadius: "50%",
              background: "#fff8dc",
              animation: `twinkle ${s.dur} ease-in-out infinite`,
              animationDelay: s.delay,
              pointerEvents: "none",
            }} />
          ))}

          <div style={{ textAlign: "center" }}>
            {/* Gold ball with infinity symbol */}
            <div style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }}>
              <div style={{
                width: 120, height: 120,
                borderRadius: "50%",
                background: "radial-gradient(circle at 38% 32%, #fffbe0 0%, #e8c93a 18%, #c5a02a 38%, #7a5e0a 65%, #2e2000 88%, #0d0900 100%)",
                boxShadow: "0 0 30px 6px rgba(197,158,42,0.5), 0 0 60px 12px rgba(197,158,42,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative",
                animation: "float 4s ease-in-out infinite",
              }}>
                {/* Specular */}
                <div style={{
                  position: "absolute", top: "14%", left: "22%",
                  width: "32%", height: "22%",
                  background: "radial-gradient(ellipse, rgba(255,255,255,0.5), transparent)",
                  borderRadius: "50%", transform: "rotate(-28deg)",
                }} />
                {/* Inner window */}
                <div style={{
                  width: 66, height: 66, borderRadius: "50%",
                  background: "radial-gradient(circle at 45% 42%, #1a1200, #0a0700 70%, #000 100%)",
                  border: "2px solid rgba(197,158,42,0.6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg viewBox="0 0 100 60" style={{ width: 52, height: 32 }}>
                    <defs>
                      <linearGradient id="ig2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fffbe0" />
                        <stop offset="40%" stopColor="#e8c93a" />
                        <stop offset="100%" stopColor="#8a6a10" />
                      </linearGradient>
                    </defs>
                    {(() => {
                      const pts = [];
                      for (let i = 0; i <= 300; i++) {
                        const t = 2 * Math.PI * i / 300;
                        const d = 1 + Math.sin(t) ** 2;
                        pts.push(`${50 + 38 * Math.cos(t) / d},${30 + 22 * Math.sin(t) * Math.cos(t) / d}`);
                      }
                      return <polyline points={pts.join(' ')} fill="none" stroke="url(#ig2)" strokeWidth="3.5" strokeLinecap="round" />;
                    })()}
                  </svg>
                </div>
              </div>
            </div>
            <h1 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "22px",
              fontWeight: 600,
              background: "linear-gradient(90deg, #8a6a10, #c5a02a, #f0d060, #c5a02a, #8a6a10)",
              backgroundSize: "250% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              marginBottom: "12px",
            }}>
              Magic AA Ball
            </h1>
            <p style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: "italic",
              fontSize: "16px",
              color: "rgba(197,160,42,0.7)",
              lineHeight: 1.7,
            }}>
              Shake your phone to receive a passage.
            </p>
            <p style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: "italic",
              fontSize: "15px",
              color: "rgba(197,160,42,0.5)",
              lineHeight: 1.7,
              marginTop: "8px",
            }}>
              Tap Continue to enable shake.
            </p>
          </div>

          <button
            onClick={requestMotionPermission}
            style={{
              background: "linear-gradient(135deg, #c5a02a, #8a6a10)",
              border: "1px solid rgba(197,158,42,0.6)",
              borderRadius: "4px",
              padding: "16px 40px",
              fontFamily: "'Cinzel', serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              color: "#fffbe0",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(197,158,42,0.4)",
            }}
          >
            Continue
          </button>

          <p style={{
            fontFamily: "'IM Fell English', serif",
            fontStyle: "italic",
            fontSize: "12px",
            color: "rgba(197,160,42,0.35)",
            textAlign: "center",
          }}>
            You can also tap the ball to receive a passage
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>
      <div style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 60% 20%, #1c1408 0%, #0a0800 55%, #000 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 12px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Lora', Georgia, serif",
      }}>

        {/* Stars */}
        {STAR_DATA.map((s, i) => (
          <div key={i} style={{
            position: "absolute",
            left: s.left, top: s.top,
            width: s.size, height: s.size,
            borderRadius: "50%",
            background: "#fff8dc",
            animation: `twinkle ${s.dur} ease-in-out infinite`,
            animationDelay: s.delay,
            pointerEvents: "none",
          }} />
        ))}

        {/* Vignette */}
        <div style={{
          position: "fixed", inset: 0,
          background: "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.75) 100%)",
          pointerEvents: "none",
        }} />



        {/* Press and hold fullscreen passage overlay */}
        {quote && magnified && (
          <div
            onMouseUp={() => setMagnified(false)}
            onTouchEnd={() => setMagnified(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "radial-gradient(ellipse at 60% 20%, #1c1408 0%, #0a0800 55%, #000 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              padding: "110px 40px 40px",
              zIndex: 50,
              animation: "magnify-in 0.35s ease both",
              cursor: "default",
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitTouchCallout: "none",
            }}
          >
            {STAR_DATA.map((s, i) => (
              <div key={i} style={{
                position: "absolute", left: s.left, top: s.top,
                width: s.size, height: s.size, borderRadius: "50%",
                background: "#fff8dc",
                animation: `twinkle ${s.dur} ease-in-out infinite`,
                animationDelay: s.delay, pointerEvents: "none",
              }} />
            ))}
            <div style={{
              position: "fixed", inset: 0,
              background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)",
              pointerEvents: "none",
            }} />
            <div style={{ textAlign: "center", maxWidth: "340px", zIndex: 2 }}>
              <p style={{
                fontFamily: "'IM Fell English', serif",
                fontStyle: "italic",
                fontSize: quote.text.length > 180 ? "19px" : quote.text.length > 120 ? "23px" : "27px",
                color: "rgba(255,248,210,0.95)",
                lineHeight: 1.65,
                fontWeight: 400,
                marginBottom: "24px",
                textShadow: "0 0 30px rgba(255,248,180,0.3)",
              }}>
                "{quote.text}"
              </p>
              <div style={{ width: "50px", height: "1px", background: "rgba(197,158,42,0.4)", margin: "0 auto 14px" }} />
              <p style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "11px",
                color: "rgba(197,158,42,0.75)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}>
                {quote.source}{quote.page ? ` · ${quote.page}` : ""}
              </p>
            </div>
            <p style={{
              position: "fixed", bottom: "40px",
              fontFamily: "'IM Fell English', serif",
              fontStyle: "italic",
              fontSize: "13px",
              color: "rgba(197,160,42,0.35)",
              zIndex: 2,
            }}>
              Release to return
            </p>
          </div>
        )}

        {/* Instruction — above ball, tappable to trigger reveal */}
        {animState !== "shaking" && (
          <p
            onClick={animState === "idle" ? () => { ensureHum(); triggerReveal(); } : undefined}
            style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: "italic",
              fontSize: "clamp(13px, 3.5vw, 16px)",
              color: "rgba(197,160,42,0.55)",
              lineHeight: 1.7,
              letterSpacing: "0.04em",
              textAlign: "center",
              zIndex: 2,
              marginBottom: "64px",
              cursor: animState === "idle" ? "pointer" : "default",
              padding: "8px 20px",
            }}>
            {quote ? "SHAKE or TAP HERE for another passage" : "Shake or tap the ball"}
          </p>
        )}

        {/* Ball + ripple wrapper */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "64px", zIndex: 2 }}>

          {/* Float wrapper — paused during shake so position stays at peak */}
          <div
            key={shakeKey}
            style={{
            animation: "float 5s ease-in-out infinite",
            animationPlayState: animState === "shaking" ? "paused" : "running",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}>

          {/* Ripple rings — inside float wrapper so they move with the ball */}
          {ripple && [0, 1, 2].map(i => (
            <div key={i} style={{
              position: "absolute",
              width: 340, height: 340,
              borderRadius: "50%",
              border: "1.5px solid rgba(197,160,42,0.5)",
              animation: `ripple-out 1s ease-out forwards`,
              animationDelay: `${i * 0.22}s`,
              pointerEvents: "none",
            }} />
          ))}
          {/* THE BALL — shake only, float handled by parent */}
          <div
            onClick={animState === "idle" && !quote ? triggerReveal : undefined}
            onMouseDown={() => quote && setMagnified(true)}
            onMouseUp={() => setMagnified(false)}
            onMouseLeave={() => setMagnified(false)}
            onTouchStart={() => { if (quote) setMagnified(true); }}
            onTouchEnd={(e) => { e.preventDefault(); setMagnified(false); }}
            style={{
              width: 310, height: 310,
              borderRadius: "50%",
              cursor: animState === "idle" ? "pointer" : "default",
              position: "relative",
              background: "radial-gradient(circle at 38% 32%, #fffbe0 0%, #e8c93a 18%, #c5a02a 38%, #7a5e0a 65%, #2e2000 88%, #0d0900 100%)",
              boxShadow: "0 0 40px 8px rgba(197,158,42,0.45), 0 0 80px 16px rgba(197,158,42,0.18), inset 0 0 40px rgba(0,0,0,0.55)",
              animation: animState === "shaking" ? "shake 1.5s ease-out forwards" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitTouchCallout: "none",
            }}
          >
            {/* Specular highlight */}
            <div style={{
              position: "absolute",
              top: "14%", left: "22%",
              width: "32%", height: "22%",
              background: "radial-gradient(ellipse, rgba(255,255,255,0.55), transparent)",
              borderRadius: "50%",
              transform: "rotate(-28deg)",
              pointerEvents: "none",
            }} />

            {/* Outer engraved ring */}
            <div style={{
              position: "absolute",
              width: 270, height: 270,
              borderRadius: "50%",
              border: "1px solid rgba(255,240,150,0.25)",
              pointerEvents: "none",
            }} />

            {/* Inner window */}
            <div style={{
              width: 175, height: 175,
              borderRadius: "50%",
              background: "radial-gradient(circle at 45% 42%, #1a1200, #0a0700 70%, #000 100%)",
              border: "2.5px solid rgba(197,158,42,0.6)",
              boxShadow: "0 0 18px rgba(197,158,42,0.35), inset 0 0 24px rgba(0,0,0,0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Idle — shAAke me */}
              {!quote && animState !== "shaking" && (
                <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontWeight: 600,
                    letterSpacing: "0.13em",
                    textTransform: "uppercase",
                    position: "absolute",
                    top: "40%", left: "0",
                    right: "0",
                    transform: "translateY(-50%)",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "2px",
                  }}>
                    <div style={{ fontSize: "12px", whiteSpace: "nowrap" }}>
                      <span style={{
                        background: "linear-gradient(160deg, #fffbe0, #c5a02a, #8a6a10)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.7,
                      }}>sh</span><span style={{
                        background: "linear-gradient(160deg, #fffbe0, #e8c93a, #c5a02a)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        fontSize: "16px",
                        filter: "drop-shadow(0 0 6px rgba(197,158,42,0.8))",
                      }}>AA</span><span style={{
                        background: "linear-gradient(160deg, #fffbe0, #c5a02a, #8a6a10)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.7,
                      }}>ke</span>
                    </div>
                    <div style={{
                      fontSize: "12px",
                      background: "linear-gradient(160deg, #fffbe0, #c5a02a, #8a6a10)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      opacity: 0.7,
                    }}>me</div>
                  </div>
              )}

              {/* Shaking — rotating gold triangle, flat gradient stroke */}
              {animState === "shaking" && (
                <div style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  animation: "triangle-portal 1.8s linear forwards",
                  transformOrigin: "center",
                }}>
                  <svg width="88" height="80" viewBox="0 0 90 82" style={{ display: "block" }}>
                    <defs>
                      <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%"   stopColor="#fffbe0" />
                        <stop offset="35%"  stopColor="#e8c93a" />
                        <stop offset="70%"  stopColor="#c5a02a" />
                        <stop offset="100%" stopColor="#7a5200" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="45,5 85,75 5,75"
                      fill="none"
                      stroke="url(#tg)"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}

              {/* Smoke wisps — only when quote is showing */}
              {quote && animState !== "shaking" && [
                { top:"30%", left:"10%", w:"80%", h:"18%", delay:"0.5s", dur:"4s" },
                { top:"50%", left:"5%",  w:"90%", h:"14%", delay:"1.8s", dur:"5s" },
                { top:"65%", left:"15%", w:"70%", h:"16%", delay:"2.6s", dur:"4.5s" },
              ].map((w,i) => (
                <div key={i} style={{
                  position:"absolute",
                  top: w.top, left: w.left,
                  width: w.w, height: w.h,
                  background: "radial-gradient(ellipse, rgba(197,158,42,0.12), transparent 70%)",
                  borderRadius: "50%",
                  filter: "blur(4px)",
                  animation: `wisp ${w.dur} ease-in-out infinite`,
                  animationDelay: w.delay,
                  pointerEvents: "none",
                }} />
              ))}

              {/* Quote inside the ball — smoky reveal */}
              {quote && animState !== "shaking" && (
                <div style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "78%",
                  zIndex: 2,
                }}>
                  <p style={{
                    fontFamily: "'IM Fell English', serif",
                    fontStyle: "italic",
                    fontSize: quote.text.length > 180 ? "10px" : quote.text.length > 120 ? "11.5px" : "13.5px",
                    color: "rgba(255,248,210,0.93)",
                    lineHeight: 1.5,
                    fontWeight: 400,
                    margin: 0,
                    width: "100%",
                    textAlign: "center",
                    animation: "reveal-quote 2.4s ease-out both",
                    animationDelay: "0.2s",
                    textShadow: "0 0 18px rgba(255,248,180,0.7), 0 0 32px rgba(197,158,42,0.4), 0 0 6px rgba(255,240,150,0.5)",
                  }}>
                    "{quote.text}"
                  </p>
                </div>
              )}
            </div>
          </div>
          </div>{/* end float wrapper */}
        </div>

        {/* Source line — outside ball */}
        {quote && animState === "idle" && (
          <div
            key={quote.text + "-source"}
            style={{
            textAlign: "center",
            zIndex: 2,
            marginTop: "10px",
            animation: "fade-up 1.2s ease both",
            animationDelay: "1.8s",
            animationFillMode: "both",
            opacity: 0,
          }}>
            <p style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "11px",
              color: "rgba(197,158,42,0.85)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textShadow: "0 0 8px rgba(197,158,42,0.5)",
            }}>
              {quote.source}{quote.page ? ` · ${quote.page}` : ""}
            </p>
          </div>
        )}

        {/* Instruction — tap/shake always visible, share appears after passage */}
        <div style={{
          textAlign: "center", zIndex: 2, marginTop: "4px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "120px",
        }}>
          {/* Share button — only after passage fully appears */}
          {quote && animState === "idle" && (
            <div style={{
              opacity: 0,
              animation: "fade-up 1.2s ease both",
              animationDelay: "2.5s",
              animationFillMode: "both",
            }}>
              <button
                onClick={() => {
                  const text = `"${quote.text}"\n— ${quote.source}${quote.page ? ` ${quote.page}` : ""}\n\nReceived on the Magic AA Ball app\nhttps://magic-aa-ball.vercel.app`;
                  if (navigator.share) {
                    navigator.share({
                      title: "Magic AA Ball",
                      text,
                      url: "https://magic-aa-ball.vercel.app",
                    });
                  } else {
                    navigator.clipboard?.writeText(text);
                  }
                }}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(197,158,42,0.4)",
                  borderRadius: "3px",
                  padding: "8px 24px",
                  fontFamily: "'Cinzel', serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: "rgba(197,160,42,0.7)",
                  cursor: "pointer",
                  textTransform: "uppercase",
                }}
              >
                Share Passage
              </button>
            </div>
          )}
        </div>

        {/* Privacy policy — required for App Store */}
        <div style={{
          position: "fixed",
          bottom: "10px",
          width: "100%",
          textAlign: "center",
          zIndex: 2,
          pointerEvents: "auto",
        }}>
          <a
            href="https://magic-aa-ball.carrd.co/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "9px",
              color: "rgba(197,160,42,0.25)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Privacy Policy
          </a>
        </div>

      </div>
    </>
  );
}
