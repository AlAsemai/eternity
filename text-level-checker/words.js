// One line per word (a flemma): headword:band.cefr then its other forms.
// band = thousand-word frequency band (21 = beyond 20K); cefr 0-5 = A1-C2, - = not listed.
// Bands built from wordfreq (Robyn Speer, data CC BY-SA 4.0). Levels: CEFR-J Wordlist 1.5 (Yukio Tono, TUFS) and Octanove C1/C2 1.0 (CC BY-SA 4.0).
// This derived list is shared under CC BY-SA 4.0.
const WORDS=`the:1.0
be:1.0 is was are were been being am beings
to:1.0
a:1.0 an
and:1.0
of:1.0
i:1.0 my me
in:1.0
you:1.0 your yours
that:1.0 those
it:1.0 its
for:1.0
have:1.0 has had having
he:1.0 his him
on:1.0
this:1.0 these
with:1.0
they:1.0 their them theirs
we:1.0 our us ours
as:1.0
at:1.0
not:1.0
by:1.0
do:1.0 did does doing done doings
but:1.0
from:1.0
she:1.0 her hers
or:1.0
all:1.0
so:1.0
get:1.0 got getting gets gotten
one:1.0 ones
if:1.0
can:1.0 cans canned canning
will:1.0 willing wills willed
like:1.0 liked likes liking
just:1.0
make:1.0 made making makes
good:1.0 best better goods bettering bested bests bettered betters besting
go:1.0 going went goes gone
about:1.0
up:1.0 ups upped upping
out:1.0 outs
what:1.0
say:1.0 said says saying sayings
when:1.0
time:1.0 times timing timed timings
more:1.0
who:1.0 whom
no:1.0
there:1.0
which:1.0
see:1.0 seen saw seeing sees saws sawed sawing sawn
think:1.0 thought thinking thinks thoughts
would:1.0
know:1.0 known knew knows knowing
year:1.0 years
new:1.0 newest newer
people:1.0 peoples peopled
take:1.0 took taking taken takes takings
how:1.0 hows
other:1.0 others
use:1.0 used using uses
some:1.0
also:1.0
work:1.0 working works worked workings
want:1.0 wanted wants wanting
now:1.0
come:1.0 came coming comes comings
look:1.0 looking looks looked
than:1.0
need:1.0 needs needed needing
only:1.0
day:1.0 days
first:1.0 firsts
after:1.0
into:1.0
two:1.0
over:1.0 overs
find:1.0 found finding finds findings founding founds
give:1.0 given gave giving gives givens
any:1.0
then:1.0
could:1.0
back:1.0 backed backing backs
way:1.0 ways
well:1.0 wells welling welled
thing:1.0 things
because:1.0
right:1.0 rights righting righted
state:1.1 states stated stating
where:1.0 wheres
most:1.0
much:1.0
very:1.0
man:1.0 men manning mans manned
even:1.1 evens evened
should:1.0
may:1.0
here:1.0
really:1.0
great:1.0 greater greatest greats
too:1.0
call:1.0 called calling calls
play:1.0 playing played plays
show:1.0 shows shown showing showed
before:1.0
off:1.0
why:1.0
love:1.0 loved loves loving
still:1.0 stills stiller stilled
tell:1.0 told telling tells
game:1.0 games gaming gamer gamed
long:1.0 longer longest longing longed longs longings
many:1.0
never:1.0
leave:1.0 left leaving leaves lefts
world:1.0 worlds
start:1.0 started starting starts
try:1.0 trying tried tries
high:1.0 higher highest highs
mean:1.0 means meant meaning meanings meanest meaner
life:1.0
down:1.0 downs downing downed
last:1.1 lasting lasted lasts
help:1.0 helped helping helps helpings
through:1.0
part:1.1 parts parted parting
while:1.1 whiles
place:1.0 places placed placing
home:1.0 homes homing homed
such:1.1
include:1.1 including included includes
feel:1.0 felt feels felts
old:1.0 older oldest olds eldest
keep:1.0 kept keeping keeps
end:1.0 ended ends ending endings
change:1.0 changes changed changing
something:1.0
school:1.0 schools schooling schooled
same:1.0
own:1.0 owned owns owning
house:1.0 housing houses housed housings
run:1.0 running ran runs runnings
both:1.0
every:1.0
big:1.0 biggest bigger
three:1.0
woman:1.0 women
around:1.0
between:1.0
name:1.0 named names naming
always:1.0
team:1.0 teams teamed teaming
put:1.0 putting puts
little:1.0 littlest littler
since:1.1
point:1.0 points pointed pointing
live:1.0 lives lived
another:1.0
company:1.1 companies
win:1.0 won winning wins
family:1.0 families
talk:1.0 talking talked talks
ask:1.0 asked asking asks
under:1.0
during:1.1
become:1.0 became becomes becoming
number:1.0 numbers numbered numbering
week:1.0 weeks
service:1.2 services servicing serviced
set:1.0 setting sets settings
group:1.0 groups grouped grouping groupings
guy:1.0 guys
friend:1.0 friends
bad:1.0 worst worse
second:1.0 seconds seconded seconding
again:1.0
next:1.1
child:1.0 children
please:1.0 pleased pleasing pleases
open:1.0 opening opened opens openings
each:1.0
mr:1.0
without:1.1
lot:1.0 lots
system:1.1 systems
write:1.0 written writing wrote writes
against:1.1
must:1.0
city:1.0 cities
move:1.0 moving moved moves
sure:1.0 surest surer
happen:1.0 happened happens happening happenings
case:1.0 cases casing casings cased
support:1.1 supporting supported supports
let:1.0 letting lets
pay:1.0 paid paying pays payed
ever:1.1
might:1.1
hold:1.0 held holding holds holdings
base:1.1 based bases basing baser
stop:1.0 stopped stops stopping
turn:1.0 turned turns turning
free:1.0 freed freeing frees freer freest
money:1.0 monies moneys
head:1.0 heads headed heading headings
country:1.1 countries
night:1.0 nights
hear:1.0 heard hearing hearings hears
hand:1.0 hands handed handing
post:1.0 posted posts posting postings
lead:1.1 led leading leads
book:1.0 books booked booking bookings
area:1.1 areas
order:1.0 ordered orders ordering
someone:1.0
plan:1.0 plans planning planned
report:1.1 reported reports reporting
bring:1.0 brought bringing brings
believe:1.0 believed believes believing
few:1.1 fewer fewest
line:1.0 lines lined lining linings
away:1.0
care:1.0 cares caring cared
job:1.0 jobs jobbing
business:1.0 businesses
until:1.0
problem:1.0 problems
hour:1.0 hours
month:1.0 months
power:1.1 powers powered powering
government:1.1 governments
real:1.0 reals reis rial realest rials reales
small:1.0 smaller smallest
god:1.3 gods
top:1.0 tops topped topping toppings
kill:1.0 killed killing kills killings
large:1.0 largest larger
party:1.0 parties partying partied
watch:1.0 watching watched watches
different:1.0
hard:1.0 harder hardest
girl:1.0 girls
low:1.1 lower lowest lowered lowering lows lowers lowing
question:1.0 questions questioning questioned
issue:1.1 issues issued issuing
face:1.0 faces facing faced facings
person:1.0 persons
side:1.0 sides sided siding sidings
however:1.1
early:1.0 earlier earliest
cause:1.1 caused causes causing
member:1.1 members
result:1.0 results resulting resulted
public:1.1 publics
story:1.0 stories
hope:1.0 hoping hopes hoped
law:1.1 laws
word:1.0 words wording worded
water:1.0 waters watering watered
read:1.0 reads
seem:1.1 seems seemed seeming
wait:1.0 waiting waited waits
provide:1.1 provided provides providing
car:1.0 cars
today:1.0 todays
full:1.0 fuller fullest
level:1.1 levels leveled leveling levelled levelling
nothing:1.0 nothings
begin:1.0 began beginning begins begun beginnings
buy:1.0 bought buying buys
already:1.0
anything:1.0
player:1.0 players
miss:1.0 missing missed misses
understand:1.1 understanding understood understands understandings
die:1.1 died dying dies dice diced dicing
force:1.1 forces forced forcing
enough:1.1
everything:1.0
yet:1.0
season:1.2 seasons seasoned seasoning seasonings
four:1.0
once:1.0
add:1.0 added adding adds
white:1.0 whites whiting whiter whitest
close:1.0 closer closing closest closes closings closers
shoot:1.1 shot shooting shots shoots shootings
study:1.0 studies studied studying
national:1.1 nationals
meet:1.0 met meets
music:1.0
video:1.0 videos
control:1.1 controlled controls controlling
young:1.0 younger youngest
act:1.1 acting acts acted
send:1.1 sent sending sends
war:1.0 wars warring
record:1.1 records recorded recording recordings
far:1.1 farther furthest farthest
form:1.0 forms formed forming
fall:1.1 fell falling falls fallen felled felling fells
kind:1.0 kinds kinder kindest
though:1.1
yes:1.0
learn:1.0 learning learned learnt learns learnings
follow:1.1 followed follows
thank:1.0 thanked thanking
fact:1.1 facts
shit:1.- shits shitting shat
actually:1.1
later:1.0
less:1.1
light:1.0 lights lighting lit lighter lighted lightest lighters
hit:1.1 hits hitting
unite:1.2 united uniting unites
reason:1.0 reasons reasoning reasoned
break:1.0 broke breaking breaks
black:1.0 blacks blacked blackest blacker blacking
kid:1.0 kids kidding
course:1.0 courses coursing coursed
deal:1.1 dealing deals dealt
continue:1.1 continued continues continuing
stay:1.0 staying stayed stays staves staid
late:1.0 latest
mind:1.0 minds minded minding
market:1.1 marketing markets marketed
term:1.2 terms termed terming
general:1.2 generals
body:1.0 bodies
fight:1.0 fighting fought fights
minute:1.0 minutes
train:1.0 training trained trains trainings
idea:1.0 ideas
allow:1.1 allowed allows allowing
matter:1.0 matters mattered
everyone:1.0
president:1.2 presidents
list:1.0 listed lists listing listings
drive:1.0 driving driven drove drives droves
return:1.1 returned returns returning
share:1.0 shared sharing shares
stand:1.0 standing stands stood standings
class:1.0 classes classed
following:1.0 followings
age:1.0 ages aged aging ageing
whole:1.1 wholes
together:1.0
court:1.1 courts courting courted
single:1.1 singles singled singling
check:1.0 checked checking checks
lie:1.1 lies lying lay laid lied laying lays lain
offer:1.1 offered offers offering offerings
create:1.1 created creating creates
death:1.1 deaths
speak:1.0 speaking spoke spoken speaks spokes
student:1.0 students
five:1.0
maybe:1.0
per:1.2
room:1.0 rooms rooming roomed
office:1.0 offices
local:1.1 locals
test:1.0 testing tests tested
remember:1.0 remembered remembering remembers
increase:1.1 increased increasing increases
eye:1.0 eyes eyed eyeing eying
grow:1.0 growing grew grown grows
food:1.0 foods
fire:1.0 fired firing fires firings
experience:1.1 experienced experiences experiencing
health:1.0
important:1.0
least:1.1
news:1.0
within:1.1
consider:1.1 considered considering considers
event:1.0 events
design:1.0 designed designs designing
cost:1.1 costs costing costed
community:1.3 communities
date:1.0 dating dates dated
receive:1.1 received receiving receives
release:1.1 released releases releasing
information:1.0 informations
able:1.2
thanks:1.0
university:1.1 universities
sign:1.0 signed signs signing
type:1.0 types typing typed
price:1.0 prices pricing priced
pass:1.1 passed passing passes
sell:1.0 sold selling sells
program:1.0 programs programing
human:1.1 humans
social:1.0 socials
ago:1.0
easy:1.0 easier easiest
walk:1.0 walking walked walks
half:1.0 halves
spend:1.0 spent spending spends
million:1.1 millions
often:1.0
vote:1.0 votes voted voting
sound:1.1 sounds sounded sounding sounder soundings
view:1.1 views viewed viewing
boy:1.0 boys
research:1.1 researching researched researches
true:1.0 truer truest
song:1.0 songs
south:1.1
eat:1.0 eating ate eaten eats
history:1.0 histories
cover:1.0 covered covers covering coverings
bit:1.1 bits
process:1.2 processes processing processed
wrong:1.0 wrongs wronged
air:1.1 aired airing airs
short:1.0 shorter shorts shortest shorted shorting
art:1.0 arts
almost:1.0
lost:1.1
several:1.1
present:1.0 presented presents presenting
star:1.0 stars starring starred
project:1.3 projects projected projecting
action:1.0 actions
rule:1.0 rules ruled ruling rulings
pretty:1.0 prettier prettiest
building:1.0 buildings
cut:1.0 cutting cuts cuttings
account:1.1 accounts accounting accounted
nice:1.0 nicer nicest
along:1.0
anyone:1.0
else:1.0
happy:1.0 happier happiest
note:1.0 notes noted noting
street:1.0 streets
build:1.0 built builds
save:1.0 saved saving saves
land:1.1 landing lands landed landings
probably:1.1
yeah:1.1
rate:1.1 rates rated
heart:1.0 hearts
phone:1.0 phones phoned phoning
international:1.1 internationals
past:1.0 pasts
possible:1.1
example:1.0 examples
film:1.1 films filming filmed
expect:1.1 expected expecting expects
soon:1.0 sooner soonest
claim:1.1 claims claimed claiming
require:1.2 required requires requiring
picture:1.0 pictures pictured picturing
due:1.0
series:1.2
special:1.0 specials
attack:1.1 attacks attacked attacking
son:1.0 sons
site:1.0 sites sited siting
appear:1.1 appears appeared appearing
future:1.0 futures
development:1.2 developments
answer:1.0 answers answered answering
final:1.1 finals
data:1.3
north:1.1
police:1.1 policing polices policed
morning:1.0 mornings
field:1.0 fields fielding fielded
red:1.0 reds redder
bank:1.0 banks banking banked
pick:1.0 picked picking picks
third:1.1 thirds
position:1.1 positions positioned positioning
moment:1.0 moments
source:1.1 sources sourced sourcing
remain:1.1 remains remaining remained
clear:1.1 cleared clearing clearer clears clearest clearings
strong:1.0 stronger strongest
chance:1.1 chances chanced
near:1.0 nearest nearing nearer nears neared
step:1.0 steps stepped stepping
either:1.0
sit:1.0 sitting sat sits sittings
decide:1.1 decided decides deciding
baby:1.0 babies
road:1.1 roads
charge:1.2 charges charged charging
rather:1.1
whether:1.2
feature:1.1 features featuring featured
model:1.1 models modeling modelling modeled modelled
drink:1.0 drinking drunk drinks drank drunks drunker
major:1.1 majors majoring majored
movie:1.0 movies
board:1.0 boards boarding boarded
further:1.1 furthering furthered furthers
character:1.0 characters
goal:1.0 goals
park:1.0 parking parks parked
among:1.1
myself:1.1
yourself:1.0
college:1.0 colleges
lose:1.1 losing loses
wear:1.0 wearing wore worn wears
serve:1.1 served serving serves servings
sale:1.0 sales
reach:1.1 reached reaching reaches
value:1.1 values valued valuing
fast:1.0 faster fastest fasting fasted fasts
living:1.0 livings
figure:1.1 figures figured figuring
although:1.1
fun:1.0
media:1.3
trade:1.1 trading traded trades
complete:1.1 completed completing completes
policy:1.2 policies
parent:1.0 parents
product:1.1 products
town:1.0 towns
fine:1.0 finest fines fined finer fining
front:1.0 fronts fronted fronting
march:1.0 marching marched marches
enjoy:1.0 enjoyed enjoying enjoys
match:1.0 matches matching matched
finish:1.0 finished finishing finishes
review:1.0 reviews reviewed reviewing
mother:1.0 mothers mothering
behind:1.0 behinds
father:1.0 fathers fathered fathering
political:1.1
quite:1.1
six:1.0
west:1.1
space:1.1 spaces spaced spacing
carry:1.0 carried carrying carries
join:1.0 joined joining joins
drop:1.0 dropped dropping drops
link:1.2 links linked linking
interest:1.1 interests
forget:1.0 forgot forgotten forgetting forgets
wish:1.0 wishes wished wishing
fan:1.0 fans fanning fanned
ready:1.0 readied readying readies
center:1.1 centers centered centering
club:1.0 clubs clubbing clubbed
education:1.1 educations
former:1.2 formers
according:1.-
available:1.2
sometimes:1.2
current:1.2 currents
couple:1.1 couples coupled coupling couplings
visit:1.0 visited visiting visits
relationship:1.2 relationships
draw:1.0 drawing drawn drew draws drawings
tax:1.2 taxes taxed taxing
mark:1.1 marked marks marking markings
dog:1.0 dogs dogged dogging
feeling:1.0 feelings
rest:1.2 resting rests rested
official:1.1 officials
department:1.2 departments
effect:1.1 effects effected effecting
period:1.0 periods
fund:1.2 funds funding funded
choose:1.0 chosen chose choosing chooses
wife:1.0 wives
bill:1.1 bills billed billing
industry:1.2 industries
agree:1.0 agreed agrees agreeing
officer:1.0 officers
listen:1.0 listening listened listens
self:1.0 selves
condition:1.1 conditions conditioning conditioned
race:1.2 racing races raced
describe:1.0 described describes describing
outside:1.0 outsides
produce:1.1 produced producing produces
across:1.1
himself:1.1
brother:1.0 brothers
catch:1.0 caught catching catches
foot:1.2 feet footing footed footings foots
focus:1.0 focused focusing focuses focussed focussing foci focusses
main:1.2 mains
ground:1.0 grounds grounded grounding
summer:1.0 summers
decision:1.2 decisions
security:1.2 securities
page:1.0 pages paging paged
article:1.0 articles
dr:1.0
instead:1.1
king:1.0 kings
property:1.2 properties
press:1.2 pressed pressing presses
energy:1.3 energies
common:1.1 commons commoner commoners commonest
role:1.0 roles
cool:1.0 cooling cooler cooled coolest cools coolers
round:1.1 rounds rounded rounding rounder
total:1.2 totals totaled totaling totalling totalled
meeting:1.0 meetings
size:1.0 sized sizes sizing
sense:1.1 senses sensing sensed
sex:1.2 sexes sexed sexing
director:1.1 directors
sleep:1.0 sleeping slept sleeps
comment:1.2 comments commented commenting
card:1.0 cards carded carding
standard:1.2 standards
practice:1.0 practices practicing practiced
store:1.0 stores stored storing
relate:1.2 related relating relates
beautiful:1.0
hate:1.1 hated hates hating
election:1.2 elections
amount:1.2 amounts amounted amounting
travel:1.0 traveling travelling traveled travels travelled
individual:1.2 individuals
title:1.1 titles titled titling
performance:1.1 performances
ship:1.0 ships shipping shipped
range:1.1 ranging ranges ranged
stage:1.0 stages staged staging
mine:1.0 mining mines mined
church:1.0 churches
guess:1.0 guessing guessed guesses
piece:1.0 pieces pieced piecing
raise:1.1 raised raising raises
beat:1.2 beating beats beaten beatings
trust:1.1 trusted trusts trusting
especially:1.1
june:1.0
similar:1.1
teach:1.0 teaching taught teaches teachings
average:1.1 averaged averaging averages
perfect:1.1 perfected perfecting perfects
concern:1.1 concerned concerns concerning
photo:1.0 photos
style:1.1 styles styled styling
score:1.2 scored scores scoring
arm:1.0 arms armed arming
society:1.1 societies
track:1.1 tracks tracking tracked
explain:1.1 explained explains explaining
exist:1.1 existing exists existed
throw:1.0 threw throwing thrown throws
military:1.1 militaries
personal:1.0 personals
likely:1.1 likelier likeliest
above:1.0
tv:1.0
paper:1.0 papers papered
key:1.0 keys keyed keying
hot:1.0 hottest hotter hots
blue:1.0 blues bluer bluest blued
operation:1.2 operations
publish:1.1 published publishing publishes
science:1.0 sciences
inside:1.0 insides
sport:1.0 sports sporting sported
private:1.1 privates
detail:1.1 details detailed detailing
april:1.0
county:1.2
dead:1.1
english:1.-
online:1.1
wall:1.0 walls walled walling
door:1.0 doors
cross:1.1 crossed crossing crosses crossings crosser crossers
leader:1.0 leaders
activity:1.0 activities
enter:1.1 entered entering enters
suggest:1.1 suggested suggests suggesting
situation:1.1 situations
language:1.0 languages
image:1.1 images imaging imaged
award:1.1 awards awarded awarding
middle:1.0 middling middles
stuff:1.1 stuffed stuffing stuffs
sorry:1.0
material:1.1 materials
gold:1.0 golds
choice:1.1 choices choicest
box:1.0 boxes boxing boxed
original:1.1 originals
finally:1.1
july:1.0
unit:1.1 units
attempt:1.1 attempts attempted attempting
plant:1.1 plants planted planting plantings
voice:1.1 voices voiced voicing
production:1.1 productions
fail:1.1 failed failing fails failings
apply:1.1 applied applying applies
pull:1.1 pulled pulling pulls
code:1.0 codes coding coded
loss:1.2 losses
reading:1.0 readings
alone:1.0
certain:1.1
east:1.1
medical:1.1
themselves:1.1
worth:1.2
green:1.0 greens greener greening greenest
wonder:1.1 wondering wondered wonders
ball:1.0 balls balling balled
technology:1.0 technologies
benefit:1.2 benefits benefited benefiting benefitted benefitting
league:1.2 leagues
network:1.2 networks networking networked
cup:1.0 cups cupping cupped
forward:1.1 forwards forwarded forwarding
effort:1.1 efforts
message:1.0 messages messaging messaged
clean:1.0 cleaning cleaned cleaner cleaners cleans cleanest
evidence:1.1 evidenced evidences
protect:1.2 protected protecting protects
fly:1.0 flying flew flies flown
exactly:1.1
september:1.0
usually:1.0
chief:1.2 chiefs
quality:1.1 qualities
risk:1.2 risks risking risked
accept:1.1 accepted accepting accepts
patient:1.1 patients
rock:1.1 rocks rocking rocked
worry:1.0 worried worries worrying
version:1.3 versions versioning
gun:1.1 guns gunned gunning
mom:1.0 moms
perform:1.1 performed performing performs
mention:1.1 mentioned mentions mentioning
nation:1.1 nations
station:1.0 stations stationed stationing
mile:1.2 miles
fit:1.1 fits fitted fitting fittings fitter fittest fitters
hospital:1.0 hospitals
ok:1.0
whatever:1.1
lord:1.- lords
deep:1.1 deeper deepest
challenge:1.1 challenges challenging challenged
treat:1.2 treated treating treats
union:1.2 unions
letter:1.0 letters lettering lettered
dream:1.0 dreams dreaming dreamed dreamt
remove:1.2 removed removing removes
block:1.0 blocks blocked blocking
daughter:1.0 daughters
judge:1.0 judges judging judged
management:1.2 managements
federal:1.3 federals
drug:1.1 drugs drugged drugging
difference:1.0 differences
bed:1.0 beds bedding bedded
oil:1.1 oils oiled oiling
contain:1.2 contains contained containing
notice:1.1 noticed notices noticing
region:1.2 regions
animal:1.0 animals
island:1.0 islands
safe:1.1 safer safest safes
direct:1.1 directed directing directs
lady:1.0 ladies
coach:1.0 coaching coaches coached
minister:1.3 ministers ministering ministered
table:1.0 tables tabled tabling
approach:1.2 approaches approaching approached
damn:1.3 damned damning damnedest
central:1.2
hey:1.1
upon:1.1
various:1.2
prove:1.2 proved proven proves proving
respect:1.2 respected respects respecting
improve:1.1 improved improving improves
simple:1.1 simpler simplest simples
scene:1.1 scenes
surprise:1.0 surprised surprising surprises
teacher:1.0 teachers
search:1.1 searching searched searches
compare:1.1 compared comparing compares
district:1.2 districts
cell:1.2 cells
organization:1.2 organizations
reduce:1.2 reduced reducing reduces
attention:1.1 attentions
poor:1.0 poorer poorest
opportunity:1.1 opportunities
football:1.0 footballs
color:1.0 colors colored coloring
natural:1.1 naturals
professional:1.1 professionals
blood:1.1 blooded bloods
october:1.0
career:1.2 careers
file:1.0 filed files filing filings
council:1.2 councils
touch:1.0 touched touching touches
staff:1.1 staffing staffed staffs
hell:1.3 hells
sort:1.2 sorts sorted sorting
river:1.0 rivers
credit:1.1 credits credited crediting
gain:1.2 gained gains gaining
response:1.1 responses
push:1.0 pushing pushed pushes
manage:1.1 managed managing manages
amazing:1.2
august:1.0
china:1.-
economic:1.2
involved:1.2
itself:1.1
november:1.0
serious:1.2
century:1.1 centuries
hair:1.0 hairs
statement:1.1 statements
engineer:1.0 engineering engineers engineered
announce:1.2 announced announces announcing
ride:1.0 riding rides rode ridden
contact:1.1 contacts contacted contacting
represent:1.1 represented represents representing
culture:1.0 cultures cultured culturing
address:1.0 addressed addresses addressing
contract:1.3 contracts contracted contracting
establish:1.1 established establishing establishes
female:1.1 females
text:1.1 texts
operate:1.1 operating operated operates
author:1.1 authors authored authoring
sea:1.0 seas
section:1.0 sections sectioned sectioning
access:1.2 accessed accessing accesses
subject:1.0 subjects subjected subjecting
bar:1.0 bars barred barring
seek:1.1 seeking sought seeks
born:1.-
entire:1.2
january:1.0
perhaps:1.1
website:1.1
army:1.2 armies
campaign:1.3 campaigns campaigning campaigned
manager:1.1 managers
fix:1.1 fixed fixing fixes
dark:1.0 darker darkest
degree:1.1 degrees
tour:1.1 tours touring toured
demand:1.2 demands demanding demanded
double:1.1 doubled doubles doubling
realize:1.1 realized realizing realizes
measure:1.2 measures measured measuring
success:1.1 successes
album:1.0 albums
super:1.0 supers
episode:1.1 episodes
currently:1.2
financial:1.2
foreign:1.0
legal:1.2
seven:1.0
simply:1.1
hurt:1.0 hurts hurting
tree:1.0 trees
crazy:1.1 craziest crazier
roll:1.1 rolling rolls rolled
suppose:1.2 supposed supposing supposes
speed:1.1 speeds speeding sped speeded
weight:1.1 weights weighted weighting
supply:1.2 supplies supplied supplying
daily:1.1 dailies
population:1.1 populations
associate:1.2 associated associates associating
modern:1.1 moderns
december:1.0
difficult:1.0
popular:1.1
whose:1.0
spot:1.0 spots spotted spotting
truth:1.1 truths
rise:1.2 rising rises risen
fear:1.1 fears feared fearing
prepare:1.1 prepared preparing prepares
count:1.1 counts counting counted
welcome:1.0 welcomed welcoming welcomes
earth:1.1 earths
application:1.2 applications
content:1.2 contents contented
sister:1.0 sisters
worker:1.0 workers
window:1.0 windows windowed
laugh:1.0 laughing laughed laughs
movement:1.2 movements
doctor:1.0 doctors doctored doctoring
sir:1.0 sirs
internet:1.0 internets
fill:1.0 filled filling fills fillings
huge:1.2 hugest
okay:1.0
towards:1.1
pain:1.2 pains pained
option:1.2 options optioned
computer:1.0 computers
pressure:1.1 pressures pressured pressuring
treatment:1.2 treatments
burn:1.1 burning burned burns burnt burnings
master:1.3 masters mastered mastering
seat:1.0 seats seated seating
arrive:1.0 arrived arriving arrives
stock:1.3 stocks stocking stockings stocked
promise:1.1 promised promises promising
opinion:1.1 opinions
conference:1.3 conferences
brown:1.0 browns browning browned browner
association:1.1 associations
owner:1.0 owners
target:1.1 targets targeted targeting targetted targetting
user:1.3 users
below:1.0
ten:1.0
funny:1.0 funniest funnier
mix:1.1 mixed mixing mixes
partner:1.0 partners partnered partnering
handle:1.1 handling handled handles
cold:1.0 colder coldest colds
straight:1.0 straighter straights straightest
method:1.1 methods
dress:1.0 dressed dressing dresses dressings
committee:1.1 committees
wide:1.1 wider widest
specific:1.1 specifics
percent:1.2 percents
machine:1.0 machines machining machined
recent:1.1
artist:1.2 artists
update:1.2 updated updates updating
murder:1.1 murdered murders murdering
develop:1.1 developing develops
interview:1.0 interviews interviewed interviewing
refer:1.1 referred referring refers refering refered
lack:1.1 lacking lacks lacked
gas:1.1 gases gassed gassing gasses
launch:1.2 launched launching launches
battle:1.2 battles battling battled
strike:1.1 struck strikes striking stricken
agency:1.1 agencies
affect:1.2 affected affects affecting
band:1.0 bands banded banding
purpose:1.1 purposes purposed
addition:1.1 additions
host:1.1 hosted hosts hosting
growth:1.2 growths
ability:1.1 abilities
collection:1.0 collections
authority:1.2 authorities
bear:1.0 bears bearing bore borne bearings bores
february:1.0
married:1.1
shall:1.1
tonight:1.0
structure:1.1 structures structured structuring
quick:1.1 quicker quickest
grant:1.2 granted grants granting
feed:1.0 fed feeding feeds feedings
ice:1.0 icing iced ices
resource:1.2 resources resourced resourcing
ass:1.- asses
except:1.1 excepting excepted
capital:1.1 capitals
husband:1.0 husbands
hotel:1.0 hotels
spring:1.0 springs sprung sprang springing
tomorrow:1.0 tomorrows
purchase:1.3 purchased purchases purchasing
centre:1.1 centres centred centring
eight:1.0
limited:1.2
peace:1.0
recently:1.1
via:1.2
radio:1.0 radios radioed
crime:1.1 crimes
request:1.1 requested requests requesting
favorite:1.0 favorites
secret:1.1 secrets
function:2.1 functions functioning functioned
potential:2.2 potentials
fair:2.0 fairs fairer fairest fairing
reveal:2.1 revealed reveals revealing
suffer:2.2 suffering suffered suffers sufferings
kick:2.0 kicked kicking kicks
western:2.3 westerns
thousand:2.1 thousands
screen:2.1 screening screens screened screenings
trip:2.0 trips tripping tripped
normal:2.1 normals
disease:2.2 diseases
anti:2.2 antis
direction:2.1 directions
sing:2.0 singing sang sung sings
ahead:2.1
adult:2.1 adults
determine:2.2 determined determining determines
particular:2.3 particulars
brand:2.1 brands branded branding
location:2.2 locations
damage:2.2 damages damaging
impact:2.1 impacts impacted impacting
customer:2.1 customers
floor:2.0 floors flooring floored
solution:2.1 solutions
heavy:2.0 heavier heaviest heavies
imagine:2.0 imagined imagining imagines
avoid:2.1 avoided avoiding avoids
hide:2.0 hidden hiding hid hides
positive:2.2 positives
agent:2.1 agents
certainly:2.1
completely:2.2
despite:2.2
hi:2.0
interesting:2.0
nearly:2.1
previous:2.2
quickly:2.0
extra:2.1 extras
discuss:2.0 discussed discussing discusses
brain:2.0 brains brained
cry:2.0 crying cried cries
dollar:2.0 dollars
vehicle:2.2 vehicles
commission:2.3 commissioned commissions commissioning
skill:2.0 skills skilled skilling
occur:2.2 occurred occurs occurring occured occuring
shop:2.0 shops shopped
justice:2.2 justices
income:2.2 incomes
ring:2.0 rings rang ringing rung rungs
throughout:2.2
channel:2.2 channels channeling channeled channelled channelling
item:2.0 items
sun:2.0 suns sunning
copy:2.0 copies copied copying
deliver:2.2 delivered delivering delivers
introduce:2.0 introduced introducing introduces
pop:2.0 pops popped popping
nature:2.1 natures
weekend:2.0 weekends
separate:2.1 separated separating separates
employee:2.3 employees
memory:2.0 memories
dance:2.0 dances danced
camera:2.0 cameras
maintain:2.2 maintained maintaining maintains
absolutely:2.2
additional:2.1
beyond:2.1
immediately:2.2
significant:2.1
unless:2.2
identify:2.3 identified identifying identifies
construction:2.2 constructions
waste:2.2 wasted wasting wastes
blow:2.0 blown blowing blew blows
trial:2.3 trials
prevent:2.1 preventing prevented prevents
map:2.0 maps mapping mapped mappings
hill:2.0 hills
express:2.1 expressed expressing expresses
pro:2.1 pros
slow:2.0 slower slowed slowing slows slowest
safety:2.2 safeties
male:2.1 males
dad:2.0 dads
connect:2.2 connected connecting connects
doubt:2.1 doubts doubted doubting
gift:2.0 gifts gifted gifting
beach:2.0 beaches beached
theory:2.2 theories
driver:2.0 drivers
leg:2.0 legs
factor:2.3 factors factored factoring
secretary:2.1 secretaries
wow:2.- wowed wows wowing
hundred:2.1 hundreds
wind:2.0 winds winding winded windings
replace:2.1 replaced replacing replaces
rank:2.2 ranked ranks ranking rankings
engine:2.2 engines
shape:2.1 shaped shapes shaping
regular:2.1 regulars
rich:2.0 richer richest
transfer:2.2 transferred transfers transferring
skin:2.2 skins skinned skinning
definitely:2.2
friday:1.0
knowledge:2.1
particularly:2.2
bag:2.0 bags bagged bagging
jump:2.0 jumped jumping jumps
wood:2.1 woods wooded
print:2.1 printed printing prints
weapon:2.2 weapons
senior:2.1 seniors
destroy:2.1 destroyed destroying destroys
cent:2.1 cents
influence:2.1 influenced influences influencing
discover:2.1 discovered discovering discovers
cook:2.0 cooking cooked cooks
wake:2.0 woke waking wakes woken waked
defense:2.2 defenses
sweet:2.0 sweets sweetest sweeter
winner:2.1 winners
mission:2.2 missions
steal:2.1 stolen stealing stole steals
commercial:2.2 commercials
nobody:2.1 nobodies
plus:2.1 pluses
marriage:2.2 marriages
developed:2.1
generally:2.2
global:2.2
interested:2.0
agreement:2.2 agreements
cat:2.0 cats
tie:2.1 tied ties tying
cancer:2.2 cancers
camp:2.0 camps camping camped
stupid:2.2 stupidest stupider
trump:2.- trumps trumped trumping
depend:2.1 depending depends depended
flight:2.1 flights
limit:2.2 limits limiting
attend:2.2 attended attending attends
reference:2.3 references referenced referencing
competition:2.1 competitions
document:2.2 documents documented documenting
majority:2.2 majorities
farm:2.0 farming farms farmed
grade:2.0 grades grading graded
arrest:2.2 arrested arrests arresting
investment:2.3 investments
professor:2.2 professors
exchange:2.1 exchanges exchanged exchanging
annual:2.2 annuals
independent:2.2 independents
analysis:2.2 analyses
insurance:2.2 insurances
physical:2.1 physicals
administration:2.2 administrations
heat:2.1 heated heats
anymore:2.1
seriously:2.1
successful:2.0
firm:2.2 firms firmer firming firmed
stone:2.0 stones stoned stoning
communication:2.1 communications
mistake:2.1 mistakes mistaken mistook mistaking
extend:2.2 extended extending extends
schedule:2.1 scheduled schedules scheduling
earn:2.1 earned earning earns
pack:2.1 packed packing packs
library:2.0 libraries
cash:2.1 cashed cashing cashes
horse:2.0 horses horsing
conduct:2.2 conducted conducting conducts
device:2.2 devices
generation:2.1 generations
facility:2.2 facilities
active:2.2 actives
division:2.3 divisions
mountain:2.0 mountains
struggle:2.2 struggling struggles struggled
load:2.1 loaded loads loading loadings
civil:2.2
none:2.2
collect:2.0 collected collecting collects
spread:2.1 spreading spreads
scale:2.1 scales scaling scaled
gay:2.2 gays gayest gayer
executive:2.3 executives
assume:2.2 assumed assuming assumes
select:2.2 selected selecting selects
environment:2.3 environments
multiple:2.3 multiples
writer:2.0 writers
locate:2.2 located locating locates
mass:2.2 masses massed massing
admit:2.1 admitted admits admitting
queen:2.1 queens
confirm:2.2 confirmed confirms confirming
estimate:2.2 estimated estimates estimating
fish:2.0 fishes fished
awesome:2.2
clearly:2.1
sunday:1.0
click:2.1 clicking clicks clicked
balance:2.2 balanced balancing balances
grand:2.3 grander grandest grands
loan:2.3 loans loaned loaning
captain:2.1 captains captained captaining
trouble:2.1 troubles troubled troubling
session:2.2 sessions
guide:2.2 guided guides guiding
injury:2.2 injuries
bird:2.0 birds
winter:2.0 winters wintering wintered
reality:2.2 realities
guard:2.1 guards guarded guarding
aid:2.2 aids aided aiding
joke:2.1 jokes joking joked
garden:2.0 gardens gardening
ticket:2.0 tickets ticketing ticketed
candidate:2.3 candidates
economy:2.2 economies
tip:2.1 tips tipped tipping
stick:2.2 sticks sticking
recommend:2.2 recommended recommends recommending
republican:2.- republicans
luck:2.0 lucked
yesterday:2.0 yesterdays
surface:2.2 surfaces surfaced surfacing
lake:2.1 lakes
anyway:2.1
easily:2.1
literally:2.3
necessary:2.1
thus:2.2
hall:2.0 halls
peter:2.- peters petered
achieve:2.1 achieved achieving achieves
village:2.1 villages
soul:2.2 souls
argue:2.1 argued arguing argues
congress:2.- congresses
cast:2.3 casting casts castings
traffic:2.1 trafficking trafficked
smart:2.0 smarter smartest smarts smarting
spirit:2.2 spirits spirited
distance:2.2 distances distancing distanced
bus:2.0 buses busses busing bussed bussing bused
refuse:2.2 refused refuses refusing
closed:2.0
directly:2.2
glad:2.0
overall:2.3
speech:2.0 speeches
smith:2.0 smiths
soldier:2.1 soldiers soldiering
appeal:2.2 appeals appealing appealed
suit:2.1 suits suited suiting
primary:2.3 primaries
element:2.2 elements
bet:2.2 betting bets
connection:2.2 connections
strange:2.0 stranger strangers strangest
deserve:2.2 deserves deserved deserving
register:2.2 registered registers registering
airport:2.0 airports
basic:2.1
effective:2.2
fully:2.1
highly:2.2
mrs:1.0
recognize:2.2 recognized recognizing recognizes
square:2.1 squares squared squaring
programme:2.0 programming programmes programmed
coast:2.1 coasts coasting coasted
weather:2.0 weathered weathering weathers
profile:2.3 profiles profiling profiled
concept:2.2 concepts
citizen:2.1 citizens
sick:2.0 sicker sickest
commit:2.2 committed committing commits
holy:2.2 holiest holier
fashion:2.1 fashioned fashions fashioning
evening:2.0 evenings
equipment:2.2 equipments
freedom:2.1 freedoms
advice:2.1 advices
pair:2.0 pairs paired pairing pairings
tool:2.0 tools tooling tooled
rose:2.0 roses
conversation:2.0 conversations
fat:2.0 fats fatter fattest
royal:2.1 royals
broken:2.0
christian:2.2
eventually:2.2
otherwise:2.2
responsible:2.2
payment:2.3 payments
complex:2.2 complexes
promote:2.2 promoting promoted promotes
tear:2.1 tears torn tearing tore teared
champion:2.2 champions championed championing
dry:2.0 dried drying dries drier driest
enemy:2.2 enemies
taste:2.2 tastes tasted tasting
protection:2.2 protections
google:2.- googled googling googles
metal:2.1 metals
status:2.2 statuses
warm:2.0 warming warmer warmed warmest warms warmers
combine:2.2 combined combining combines
mouth:2.0 mouths mouthed mouthing
profit:2.3 profits profiting profited
correct:2.0 corrected correcting corrects
strategy:2.1 strategies
budget:2.1 budgets budgeting budgeted
flow:2.2 flows flowing flowed
display:2.1 displayed displays displaying
stream:2.2 streaming streams streamed
wave:2.1 waves waving waved
aim:2.2 aimed aims aiming
nine:2.0
politics:2.2
saturday:1.0
therefore:2.1
truly:2.1
flower:2.0 flowers flowering flowered
indicate:2.1 indicated indicates indicating
foundation:2.2 foundations
bridge:2.0 bridges bridging bridged
lock:2.1 locked locks locking
estate:2.3 estates
bomb:2.2 bombs bombing bombed bombings
bottom:2.0 bottoms bottomed bottoming
appreciate:2.1 appreciated appreciates appreciating
cheap:2.1 cheaper cheapest
dude:2.2 dudes
coffee:2.0 coffees
wedding:2.1 weddings
advantage:2.1 advantages advantaged
volume:2.2 volumes
smile:2.0 smiling smiles smiled
define:2.2 defined defining defines
object:2.2 objects objected objecting
victim:2.2 victims
ban:2.3 banned banning bans
investigation:2.2 investigations
reserve:2.2 reserves reserved reserving
edge:2.2 edges edged edging
duty:2.2 duties
border:2.2 borders bordering bordered
honor:2.1 honored honors honoring
command:2.2 commands commanding commanded
switch:2.2 switched switching switches
mobile:2.0 mobiles
institute:2.2 institutes instituted instituting
sad:2.0 saddest sadder
quote:2.3 quotes quoted quoting
jack:2.- jacks jacked jacking
wing:2.2 wings winged winging
lawyer:2.1 lawyers
boat:2.0 boats boating
involve:2.2 involving involves
prior:2.3 priors
reaction:2.3 reactions
decade:2.3 decades
finance:2.2 financing finances financed
glass:2.0 glassed
hire:2.2 hired hiring hires
actual:2.3
northern:2.2
powerful:2.1
religious:2.2
species:2.3
wonderful:2.0
propose:2.2 proposed proposing proposes
healthy:2.0 healthier healthiest
secure:2.2 secured securing secures
zone:2.1 zones zoning zoned
progress:2.2 progressed progressing progresses
discussion:2.1 discussions
intend:2.2 intended intends intending
criminal:2.2 criminals
responsibility:2.2 responsibilities
hero:2.1 heroes
representative:2.2 representatives
quarter:2.0 quarters quartered quartering
edition:2.2 editions
respond:2.2 responded responding responds
prison:2.2 prisons
strength:2.1 strengths
signal:2.2 signals signaling signalling signaled signalled
encourage:2.1 encouraged encouraging encourages
restaurant:2.0 restaurants
actor:2.0 actors
exercise:2.0 exercises exercising exercised
email:2.0 emails emailed emailing
corner:2.0 corners cornered cornering
fresh:2.1 fresher freshest freshers
yard:2.0 yards
expert:2.1 experts
hole:2.0 holes holed holing
everybody:2.0
famous:2.0
southern:2.2
traditional:2.1
twice:2.1
celebrate:2.0 celebrated celebrating celebrates
tom:2.- toms
shut:2.1 shutting shuts
wild:2.1 wilder wildest wilds
survive:2.1 survived surviving survives
fourth:2.- fourths
sentence:2.0 sentences sentenced sentencing
twitter:2.- twittering twitters
route:2.3 routes routing routed
plane:2.0 planes planing planed
escape:2.1 escaped escaping escapes
resident:2.2 residents
weird:2.2 weirdest weirder
faith:2.3 faiths
critical:2.2
digital:2.2
mental:2.2
mostly:2.1
previously:2.3
totally:2.2
prime:2.3 primed primes priming
ensure:2.2 ensuring ensures ensured
journal:2.2 journals journaling
tough:2.3 tougher toughest
length:2.2 lengths
relation:2.2 relations
port:2.2 ports ported porting
net:2.1 nets netting netted
witness:2.2 witnesses witnessed witnessing
affair:2.1 affairs
magazine:2.0 magazines
inspire:2.2 inspired inspiring inspires
apple:2.0 apples
shift:2.2 shifts shifted shifting
prefer:2.1 preferred prefers preferring
fee:2.1 fees
invite:2.1 invited inviting invites
bitch:2.- bitches bitching bitched
desire:2.2 desired desires desiring
mid:2.-
sexual:2.3
boss:2.1 bosses bossing bossed
survey:2.0 surveys surveyed surveying
accident:2.1 accidents
ex:2.- exes
fuel:2.2 fuels fueled fueling fuelled fuelling
task:2.1 tasks tasked tasking
obtain:2.2 obtained obtaining obtains
bond:2.2 bonds bonding bonded
billion:2.3 billions
rain:2.0 rains raining rained
silver:2.1 silvers silvered
suck:2.3 sucks sucking sucked
variety:2.2 varieties
argument:2.1 arguments
temperature:2.1 temperatures
background:2.1 backgrounds
flat:2.0 flats flattering flatter flattered flatters
capture:2.2 captured capturing captures
abuse:2.3 abused abuses abusing
hang:2.2 hung hangs hanged
basis:2.2
shoe:2.0 shoes shod shoeing
chairman:2.1 chairmen
pattern:2.2 patterns patterned patterning
guest:2.0 guests
defend:2.2 defending defended defends
audience:2.1 audiences
negative:2.1 negatives
fellow:2.2 fellows
mail:2.0 mails mailing mailed mailings
finger:2.2 fingers fingered fingering
van:2.2 vans
sample:2.1 samples sampling sampled
download:2.1 downloaded downloading downloads
advance:2.2 advances advancing
contribute:2.2 contributed contributing contributes
ignore:2.2 ignored ignoring ignores
institution:2.3 institutions
dinner:2.0 dinners
license:2.1 licensed licensing licenses
mike:2.- mikes
shock:2.1 shocked shocking shocks
birth:2.0 births
hunt:2.2 hunting hunted hunts
reply:2.1 replied replies replying
religion:2.2 religions
apparently:2.1
monday:1.0
obviously:2.2
senate:2.-
somebody:2.1
deny:2.2 denied denying denies
client:2.3 clients
television:2.0 televisions
forest:2.1 forests forested
belong:2.1 belongs belonging belonged
chair:2.0 chairs chaired chairing
holiday:2.0 holidays holidaying
till:2.1 tills tilling tilled
alternative:2.2 alternatives
platform:2.2 platforms
failure:2.2 failures
conflict:2.2 conflicts conflicting conflicted
giant:2.2 giants
dear:2.0 dearest dears dearer
debate:2.1 debates debating debated
description:2.1 descriptions
truck:2.0 trucks trucking trucked
requirement:2.2 requirements
technique:2.2 techniques
christ:2.- christs
path:2.1 paths
blame:2.1 blamed blaming blames
edit:2.3 edited editing edits
kiss:2.0 kissing kissed kisses
dangerous:2.1
extremely:2.1
indeed:2.1
graduate:2.1 graduated graduates graduating
proud:2.2 proudest prouder
lift:2.2 lifted lifting lifts
fifth:2.2 fifths
transport:2.2 transported transporting transports
wine:2.1 wines
appearance:2.1 appearances
bowl:2.0 bowling bowls bowled
rare:2.2 rarest rarer
egg:2.0 eggs egged egging
sky:2.0 skies skied
stress:2.2 stresses stressing
labor:2.1 labored labors laboring
crash:2.2 crashed crashes crashing
consumer:2.2 consumers
nurse:2.0 nursing nurses nursed
birthday:2.0 birthdays
approve:2.2 approved approves approving
repeat:2.0 repeated repeating repeats
victory:2.2 victories
classic:2.1 classics
settle:2.2 settled settling settles
chain:2.1 chains chained chaining
lucky:2.0 luckiest luckier
apart:2.1
aware:2.2
eastern:2.2
herself:2.1
impossible:2.1
nor:2.2
pound:2.2 pounds pounding pounded
youth:2.1 youths
remind:2.1 reminds reminded reminding
expand:2.2 expanded expanding expands
paint:2.0 painted paints
ray:2.1 rays rayed
frame:2.1 frames framed framing
festival:2.0 festivals
governor:2.2 governors
busy:2.0 busiest busier busied
medicine:2.0 medicines
shirt:2.0 shirts
attorney:2.- attorneys
liberal:2.3 liberals
reflect:2.1 reflected reflects reflecting
planet:2.1 planets
entry:2.2 entries
museum:2.1 museums
software:2.1 softwares
leadership:2.2 leaderships
gather:2.1 gathered gathering gatherings gathers
neither:2.3
onto:2.2
possibly:2.1
threat:2.2 threats
debt:2.2 debts
beauty:2.1 beauties
crowd:2.1 crowds crowding
mount:2.2 mounted mounting mounts mountings
declare:2.2 declared declaring declares
joint:2.2 joints jointed
studio:2.2 studios
crew:2.3 crews crewed
frank:2.1 franks franking franked
regard:2.2 regarded regards
beer:2.1 beers
tend:2.2 tends tended tending
smoke:2.0 smoked smokes
iron:2.2 irons ironed
storm:2.1 storms stormed storming
trend:2.2 trends trending trended
root:2.1 roots rooted rooting
magic:2.1 magics
category:2.2 categories
newspaper:2.0 newspapers
monitor:2.2 monitoring monitors monitored
ad:2.2
alive:2.1
branch:2.1 branches branching branched
prince:2.0 princes
sector:2.3 sectors
weak:2.1 weaker weakest
core:2.3 cores cored coring
chapter:2.1 chapters
aspect:2.2 aspects
assistant:2.1 assistants
bottle:2.0 bottles bottled bottling
evil:2.3 evils
theme:2.3 themes
draft:2.3 drafted drafting drafts
web:2.1 webs webbing webbed
wash:2.0 washing washed washes
tank:2.2 tanks tanked tanking
valley:2.1 valleys
defeat:2.2 defeated defeats defeating
behavior:2.1 behaviors
elect:2.3 elected electing elects
martin:2.- martins
plate:2.1 plates plated plating
parliament:2.3 parliaments
cultural:2.2
slightly:2.2
technical:2.3
unique:2.2
violence:2.2
label:2.3 labels labeled labelled labeling labelling
emergency:2.1 emergencies
suspect:2.2 suspected suspects suspecting
pool:2.0 pools pooled pooling
grab:2.2 grabbed grabbing grabs
lovely:2.0 loveliest lovelies lovelier
bay:2.1 bays baying
ocean:2.2 oceans
solid:2.2 solids
assist:2.2 assisted assists assisting
adopt:2.2 adopted adopting adopts
mess:2.2 messed messing messes
regulation:2.2 regulations
painting:2.0 paintings
folk:2.2 folks
mad:2.1 madder
initial:2.2 initials
guarantee:2.2 guaranteed guarantees guaranteeing
novel:2.1 novels
revenue:2.3 revenues
tea:2.0 teas
colour:2.0 colours coloured colouring coloureds
excited:2.0
forever:2.1
somewhere:2.1
apartment:2.1 apartments
lee:2.- lees
conservative:2.2 conservatives
ruin:2.1 ruined ruins ruining
oppose:2.1 opposed opposing opposes
afternoon:2.0 afternoons
native:2.1 natives
capacity:2.2 capacities
presence:2.2 presences
inch:2.1 inches inching inched
participate:2.2 participating participated participates
split:2.1 splitting splits
blog:2.2
democratic:2.2
excellent:2.0
honest:2.2
nuclear:2.2
corporation:2.3 corporations
consist:2.1 consists consisting consisted
protest:2.2 protests protesting protested
convince:2.2 convinced convincing convinces
rent:2.1 rented renting rents
phase:2.3 phases phased phasing
ill:2.1 ills
lesson:2.0 lessons
climate:2.2 climates
proceed:2.2 proceedings proceeds proceeded proceeding
wheel:2.0 wheels wheeled wheeling
proof:2.2 proofs proofing proofed
asset:2.- assets
error:2.1 errors
regional:2.2 regionals
harry:2.- harries harried
shake:2.0 shaking shook shakes shaken
talent:2.1 talents
flag:2.0 flags flagged flagging
upper:2.2 uppers
generate:2.2 generated generating generates
delay:2.1 delayed delays delaying
editor:2.1 editors
girlfriend:2.0 girlfriends
moon:2.0 moons mooning
hello:2.0 hellos
circle:2.0 circles circling circled
clothes:2.0
electric:2.1
entirely:2.2
massive:2.2
plenty:2.1
proper:2.1
toward:2.1
useful:2.1
sub:2.- subs subbed subbing
cap:2.0 caps capped capping
vice:2.2 vices
democrat:2.- democrats
steel:2.2 steels steeled
chemical:2.1 chemicals
soft:2.1 softer softest
equal:2.2 equals equalled equaled equalling equaling
mode:2.- modes
crack:2.3 cracked cracking cracks
gate:2.1 gates gated gating
industrial:2.2 industrials
bone:2.0 bones boned boning
decline:2.2 declined declining declines
package:2.2 packages packaging packaged
labour:2.1 labours laboured labouring
wound:2.2 wounded wounds wounding
fake:2.2 faking faked fakes
knock:2.1 knocked knocking knocks
advanced:2.1
anywhere:2.1
fantastic:2.1
terrible:2.0
tired:2.0
prize:2.2 prizes prized
reform:2.3 reforms reformed reforming
possibility:2.2 possibilities
favor:2.1 favored favors favoring
smell:2.0 smells smelling smelled smelt smelting smelted
identity:2.2 identities
rush:2.1 rushed rushing rushes
sugar:2.0 sugars sugared
invest:2.2 invested investing invests
expose:2.2 exposed exposing exposes
senator:2.3 senators
instance:2.2 instances instanced
ear:2.0 ears eared
procedure:2.3 procedures
drama:2.0 dramas
territory:2.3 territories
yellow:2.0 yellows yellowing yellowed
squad:2.3 squads
jersey:2.4 jerseys
afraid:2.0
environmental:2.2
intelligence:2.1
row:2.0 rows rowing rowed
solve:2.0 solved solving solves
tooth:2.0 teeth
enable:2.2 enabled enables enabling
minimum:2.2 minimums minima
journey:2.1 journeys journeyed journeying
divide:2.1 divided dividing divides
plot:2.3 plots plotting plotted
bright:2.0 brighter brightest
freeze:2.1 frozen freezing froze freezes
improvement:2.2 improvements
topic:2.0 topics
chicken:2.0 chickens chickened
fruit:2.0 fruits fruiting fruited
producer:2.2 producers
fault:2.1 faults faulted faulting
inform:2.2 informed informing informs
mate:2.3 mates mating mated
scheme:2.3 schemes scheming schemed
ancient:2.1 ancients
politician:2.2 politicians
domestic:2.3 domestics
illegal:2.1 illegals
cycle:2.2 cycles cycled
sight:2.0 sights sighted sighting sightings
expensive:2.0
historical:2.2
honestly:2.2
originally:2.3
pm:2.0
suddenly:2.2
supreme:2.-
appropriate:2.1 appropriated appropriating appropriates
incident:2.2 incidents
troop:2.3 troops trooping
snow:2.0 snowing snows snowed
swear:2.2 sworn swearing swore swears
lunch:2.0 lunches lunching lunched
vision:2.2 visions
era:2.2 eras
pilot:2.1 pilots piloted piloting
component:2.3 components
scream:2.1 screaming screams screamed
investigate:2.3 investigated investigating investigates
fox:2.3 foxes
spell:2.0 spelling spells spelled spelt spellings
speaker:2.1 speakers
ton:2.3 tons
attitude:2.1 attitudes
principle:2.2 principles
milk:2.0 milking milked milks
wage:2.3 wages waged waging
seed:2.1 seeds seeded seeding seedings
rape:2.3 raped raping rapes
trick:2.1 tricks tricked tricking
shopping:2.0
stuck:2.2
chase:2.2 chasing chased chases
scientist:2.0 scientists
quiet:2.0 quieter quietest quieted quieting quiets
highlight:2.2 highlights highlighted highlighting
panel:2.3 panels panelled panelling
height:2.2 heights
cute:2.0 cutest cuter
shoulder:2.0 shoulders shouldered shouldering
reader:2.0 readers
excuse:2.0 excuses excused excusing
appoint:2.2 appointed appointing appoints
jail:2.2 jailed jails jailing
combination:2.2 combinations
kitchen:2.0 kitchens
repair:2.1 repairs repaired repairing
distribution:2.2 distributions
chat:2.1 chatting chats chatted
acquire:2.2 acquired acquiring acquires
bell:2.0 bells
golden:2.1
ms:1.1
regarding:2.2
scientific:2.1
publication:2.3 publications
ministry:2.- ministries
danger:2.1 dangers
minor:2.2 minors
belief:2.2 beliefs
vary:2.2 varied varying varies
lane:2.1 lanes
upset:2.1 upsetting upsets
origin:2.2 origins
context:2.1 contexts
protein:2.- proteins
button:2.0 buttons buttoned
selection:2.2 selections
stadium:2.1 stadiums stadia
angry:2.0 angrier angriest
chart:2.1 charts charting charted
angel:2.1 angels
volunteer:2.2 volunteers volunteered volunteering
employ:2.3 employed employing employs
neck:2.0 necks necked necking
contest:2.0 contested contests contesting
recover:2.2 recovered recovering recovers
internal:2.2 internals
relative:2.2 relatives
rating:2.1 ratings
compete:2.2 competing competed competes
reward:2.2 rewards rewarded rewarding
surgery:2.2 surgeries
passenger:2.1 passengers
trap:2.1 trapped traps trapping trappings
peak:2.3 peaks peaked peaking
motor:2.2 motors motoring motored
meat:2.0 meats
comfortable:2.1
emotional:2.2
everywhere:2.0
max:2.1
relatively:2.2
monster:2.2 monsters
meal:2.0 meals
photograph:2.1 photographs photographed photographing
pure:2.2 purest purer
broad:2.2 broader broadest broads
crisis:2.2 crises
championship:2.1 championships
demonstrate:2.2 demonstrated demonstrates demonstrating
attract:2.2 attracted attracting attracts
proposal:2.2 proposals
index:2.3 indices indexes indexed indexing
kingdom:2.1 kingdoms
experiment:2.2 experiments experimenting experimented
orange:2.0 oranges
warning:2.2 warnings
install:2.2 installed installing installs
zero:2.- zeros zeroes zeroed zeroing
crown:2.1 crowned crowns crowning
confidence:2.2 confidences
concert:2.0 concerts
cloud:2.0 clouds clouded clouding
friendly:2.3 friendlier friendliest
numerous:2.2
specifically:2.3
twenty:2.0
urban:2.3
submit:2.3 submitted submitting submits
definition:2.2 definitions
battery:2.1 batteries
cancel:2.2 cancelled canceled cancelling canceling cancels
salt:2.1 salts salted salting
bob:2.- bobs bobbing bobbed
bike:2.0 bikes biking biked
essential:2.2 essentials
factory:2.0 factories
suicide:2.2 suicides
mayor:2.2 mayors
explore:2.1 exploring explored explores
tradition:2.1 traditions
tower:2.0 towers towering towered
hat:2.0 hats
cream:2.0 creams creamed creaming
perspective:2.3 perspectives
aircraft:2.3 aircrafts
brief:2.2 briefing briefs briefed briefings briefest briefer
resolution:2.3 resolutions
expression:2.1 expressions
pitch:2.3 pitched pitching pitches
contribution:2.2 contributions
assembly:2.3 assemblies
observe:2.2 observed observing observes
approximately:2.2
corporate:2.3
properly:2.2
layer:2.2 layers layered layering
wire:2.2 wires wired wiring
mill:2.3 mills milling milled
journalist:2.2 journalists
circumstance:2.3 circumstances
delivery:2.2 deliveries
poll:2.- polls polling polled
portion:2.3 portions
personality:2.1 personalities
flood:2.1 flooding flooded floods
seal:2.3 sealed seals sealing
solo:2.3 solos soli soloing
adventure:2.1 adventures adventuring
heaven:2.2 heavens
academic:2.2 academics
tournament:2.2 tournaments
implement:2.3 implemented implementing implements
ally:2.3 allies allied allying
diet:2.1 diets dieting
opposite:2.1 opposites
pocket:2.0 pockets pocketed pocketing
empty:2.1 emptied emptying empties emptier
tag:2.3 tagged tags tagging
counter:2.2 counters countered countering
coverage:2.4 coverages
household:2.2 households
tiny:2.2 tiniest tinier
id:2.1 ids
rescue:2.2 rescued rescuing rescues
complain:2.1 complaining complained complains
motion:2.3 motions motioned motioning
cable:2.3 cables cabling cabled
extreme:2.2 extremes
dedicate:2.2 dedicated dedicating dedicates
ah:2.-
basically:2.1
besides:2.1
false:2.0
incredible:2.2
obvious:2.2
slowly:2.1
tuesday:1.0
whenever:2.2
occasion:2.2 occasions occasioned occasioning
reject:2.2 rejected rejects rejecting
custom:2.1 customs
don:2.- dons donned donning
shower:2.0 showers showered showering
quit:2.1 quitting quits quitted
manner:2.1 manners
marine:2.2 marines
loud:2.2 louder loudest
literature:2.2 literatures
stretch:2.2 stretched stretching stretches
accuse:2.2 accused accusing accuses
medium:2.2 mediums
gender:2.1 genders gendered
republic:2.2 republics
muscle:2.2 muscles muscled
emerge:2.2 emerging emerged emerges
attach:2.2 attached attaching attaches
afford:2.2 afforded affords affording
recall:2.2 recalled recalls recalling
boyfriend:2.0 boyfriends
ourselves:2.1
thursday:1.0
typically:3.2
unfortunately:3.1
usual:3.1
voter:3.3 voters
permit:3.2 permitted permits permitting
cake:3.0 cakes caked caking
tall:3.0 taller tallest
breakfast:3.0 breakfasts
pet:3.0 pets petting petted
roof:3.1 roofs roofing roofed
favourite:3.0 favourites
depth:3.2 depths
spin:3.3 spinning spun spins
bother:3.1 bothered bothering bothers
tight:3.0 tighter tightest
encounter:3.2 encountered encounters encountering
trail:3.2 trails trailing trailed
alcohol:3.2 alcohols
consequence:3.1 consequences
noise:3.0 noises
visitor:3.1 visitors
comic:3.1 comics
chamber:3.- chambers
farmer:3.0 farmers
calm:3.2 calming calmed calmer calms calmest
breathe:3.0 breathing breathes breathed
maximum:3.2 maxima maximums
pleasure:3.0 pleasures pleasuring
familiar:3.1 familiars
pray:3.0 praying prayed prays
nick:3.- nicks nicked nicking
tweet:3.- tweeted tweets tweeting
coat:3.0 coats coating coated coatings
capable:3.2
guilty:3.2
largely:3.2
perfectly:3.1
relevant:3.3
unable:3.2
deputy:3.3 deputies
succeed:3.1 succeeded succeeding succeeds
supporter:3.2 supporters
creative:3.1 creatives
entertainment:3.1 entertainments
shadow:3.1 shadows shadowed shadowing
strip:3.2 strips stripped stripping
premier:3.4 premiered premiers premiering
tone:3.1 tones toned toning
province:3.3 provinces
penalty:3.3 penalties
saint:3.- saints
universe:3.2 universes
sheet:3.2 sheets sheeting
neighborhood:3.2 neighborhoods
log:3.2 logs logging logged
server:3.2 servers
debut:3.4 debuted debuts debuting
blind:3.2 blinded blinds blinding blinder
chip:3.3 chips chipped chipping
shame:3.2 shaming shamed shames
appointment:3.1 appointments
educational:3.1
mainly:3.1
scared:3.2
statistics:3.3
wales:3.-
abandon:3.2 abandoned abandoning abandons
creation:3.3 creations
gear:3.3 gears geared gearing
singer:3.0 singers
conclude:3.2 concluded concludes concluding
prayer:3.2 prayers
climb:3.0 climbing climbed climbs
piss:3.- pissed pissing pisses
academy:3.2 academies
bathroom:3.0 bathrooms
aside:3.2 asides
toy:3.0 toys toying toyed
instrument:3.1 instruments instrumented
boot:3.2 boots booted booting
recovery:3.2 recoveries
legend:3.3 legends
prisoner:3.2 prisoners
disappear:3.1 disappeared disappears disappearing
mirror:3.1 mirrors mirrored mirroring
rely:3.2 relied relies relying
settlement:3.2 settlements
tape:3.1 tapes taped taping
examine:3.2 examined examining examines
combat:3.- combating combats combatting combated
cheese:3.0 cheeses
assistance:3.2
careful:3.0
pacific:3.1
reasonable:3.2
rural:3.3
typical:3.2
wednesday:1.0
emotion:3.2 emotions
grace:3.1 graces graced gracing
flash:3.2 flashing flashes flashed
engage:3.2 engaging engages
satisfy:3.1 satisfied satisfying satisfies
pretend:3.1 pretending pretended pretends
revolution:3.3 revolutions
string:3.1 strings strung stringing
sponsor:3.2 sponsored sponsors sponsoring
bunch:3.2 bunches bunched bunching
manufacturer:3.3 manufacturers
broadcast:3.2 broadcasting broadcasts broadcasted
comparison:3.2 comparisons
pump:3.2 pumps pumping pumped
highway:3.1 highways
dumb:3.3 dumbest dumber
assault:3.3 assaulted assaults assaulting
expense:3.2 expenses
convert:3.3 converted converting converts
bath:3.0 bathing baths bathed
format:3.2 formats formatting formatted
dragon:3.- dragons
interior:3.3 interiors
hook:3.3 hooked hooks hooking
terrorist:3.1 terrorists
praise:3.2 praised praising praises
veteran:3.3 veterans
turkey:3.0 turkeys
independence:3.1
random:3.-
cheat:3.3 cheating cheated cheats
joy:3.1 joys
golf:3.1 golfing
commander:3.3 commanders
complaint:3.1 complaints
drag:3.2 dragged dragging drags
slip:3.2 slipped slipping slips
navy:3.3 navies
neighbor:3.0 neighbors neighboring
convention:3.3 conventions
killer:3.1 killers
difficulty:3.1 difficulties
steam:3.2 steamed steaming steams
opposition:3.2 oppositions
designer:3.2 designers
injure:3.1 injured injuring injures
weekly:3.1 weeklies
gang:3.3 gangs ganging ganged
organisation:3.2 organisations
storage:3.2 storages
constitution:3.2 constitutions
retail:3.2 retailing retails retailed
tune:3.1 tuned tunes tuning
bound:3.2 bounds bounded bounding
fantasy:3.2 fantasies
expectation:3.3 expectations
threaten:3.3 threatened threatens
wet:3.1 wetter wetting wettest wets wetted
accurate:3.2
competitive:3.2
normally:3.2
permanent:3.2
personally:3.2
transportation:3.2
ultimately:3.3
unlike:3.1
priority:3.3 priorities
instruction:3.2 instructions
fighter:3.1 fighters
thread:3.3 threads threaded threading
slide:3.1 sliding slides slid
depression:3.2 depressions
cite:3.4 cited citing cites
exclusive:3.2 exclusives
occupy:3.2 occupied occupying occupies
punch:3.3 punched punching punches
gap:3.2 gaps gapped
partnership:3.3 partnerships
nose:3.0 noses nosed nosing
diamond:3.1 diamonds
knee:3.0 knees kneed
twin:3.2 twins twinning twinned
harm:3.1 harmed harming harms
gene:3.2 genes
retain:3.2 retained retaining retains
theatre:3.0 theatres
expansion:3.3 expansions
coin:3.1 coins coined coining
lip:3.1 lips lipped
dirty:3.0 dirtiest dirtier
basketball:3.0 basketballs
sink:3.1 sinking sunk sank sinks
severe:3.2 severest
operator:3.3 operators
slave:3.1 slaves slaving slaved
anybody:3.0
employment:3.2
frequently:3.2
hopefully:3.2
importance:3.1
latter:3.1
manufacturing:3.3
personnel:3.3
pregnant:3.2
pursue:3.1 pursuing pursued pursues
relief:3.3 reliefs
plastic:3.1 plastics
therapy:3.3 therapies
wise:3.1 wiser wisest
campus:3.1 campuses
upgrade:3.3 upgraded upgrades upgrading
thin:3.0 thinner thinning thinned thinnest thins thinners
principal:3.1 principals
sin:3.- sins sinned sinning
export:3.3 exports exported exporting
dig:3.0 digging dug digs
founder:3.- founders foundered foundering
resistance:3.3 resistances
princess:3.0 princesses
constant:3.3 constants
dozen:3.2 dozens
teen:3.2 teens
railway:3.2 railways
delete:3.2 deleted deleting deletes
contrast:3.1 contrasting contrasts contrasted
carbon:3.3 carbons
transition:3.3 transitions transitioning transitioned
shell:3.1 shells shelling shelled
legislation:3.3 legislations
existence:3.2 existences
bury:3.1 buried burying buries
swing:3.3 swinging swings swung
bite:3.1 bites biting bitten
brilliant:3.1
catholic:3.-
electronic:3.2
maintenance:3.2
matt:3.-
nearby:3.2
rice:3.0
somewhat:3.3
surely:3.2
criticism:3.3 criticisms
mar:3.- mars marred marring
extension:3.3 extensions
circuit:3.3 circuits
rip:3.3 ripped ripping rips
visual:3.2 visuals
acid:3.3 acids
rail:3.2 rails railing railings railed
disorder:3.3 disorders disordered
defence:3.2 defences
hip:3.2 hips hipper
introduction:3.2 introductions
conclusion:3.2 conclusions
bat:3.0 batting bats batted
formation:3.3 formations
breath:3.2 breaths
minority:3.2 minorities
idiot:3.3 idiots
outcome:3.3 outcomes
baseball:3.0 baseballs
assessment:3.3 assessments
absolute:3.2 absolutes
charity:3.2 charities
acknowledge:3.2 acknowledged acknowledging acknowledges
screw:3.1 screwed screws screwing
objective:3.2 objectives
leak:3.3 leaked leaks leaking
preserve:3.2 preserved preserving preserves
angle:3.2 angles angled angling
plain:3.2 plains plainer
unknown:3.1 unknowns
reverse:3.3 reversed reversing reverses
athlete:3.1 athletes
construct:3.2 constructed constructing constructs
arrangement:3.2 arrangements
sand:3.2 sands sanding sanded
arrange:3.2 arranged arranging arranges
anniversary:3.1 anniversaries
advertising:3.1
empire:3.2
exciting:3.0
heavily:3.1
multi:3.-
significantly:3.3
soviet:3.3
widely:3.1
worldwide:3.1
bush:3.1 bushes
ghost:3.0 ghosts ghosted ghosting
restore:3.2 restored restoring restores
guitar:3.0 guitars
trigger:3.2 triggered triggers triggering
chest:3.1 chests
cousin:3.0 cousins
boost:3.3 boosting boosted boosts
symptom:3.2 symptoms
retirement:3.3 retirements
warrior:3.2 warriors
comedy:3.2 comedies
achievement:3.2 achievements
vessel:3.2 vessels
immigrant:3.3 immigrants
employer:3.3 employers
suggestion:3.0 suggestions
sum:3.0 sums summed summing
bonus:3.1 bonuses
intention:3.2 intentions
dispute:3.3 disputes disputed disputing
secondary:3.3 secondaries
democracy:3.2 democracies
realise:3.1 realised realising realises
cheer:3.1 cheers cheering cheered
nail:3.2 nails nailed nailing
musical:3.1 musicals
tiger:3.0 tigers
pink:3.0 pinks pinker
bedroom:3.0 bedrooms
medal:3.1 medals
enterprise:3.3 enterprises
interaction:3.2 interactions
attractive:3.1
closely:3.2
constantly:3.2
hardly:3.1
officially:3.2
pc:3.1
raw:3.1
solar:3.3
somehow:3.2
ultimate:3.3
eliminate:3.2 eliminated eliminating eliminates
decrease:3.2 decreased decreasing decreases
mask:3.3 masks masked masking
advise:3.1 advised advising advises
cabinet:3.3 cabinets
clip:3.2 clips clipped clipping clippings
crush:3.2 crushed crushing crushes
valuable:3.2 valuables
honour:3.1 honoured honours honouring
wrap:3.2 wrapped wraps
habit:3.0 habits
junior:3.1 juniors
entitle:3.3 entitled entitles entitling
exact:3.2 exacting exacted
discovery:3.2 discoveries
mystery:3.1 mysteries
filter:3.2 filters filtering filtered
semi:3.- semis
ideal:3.0 ideals
chocolate:3.0 chocolates
contemporary:3.3 contemporaries
critic:3.2 critics
initiative:3.3 initiatives
tap:3.1 tapping tapped taps
discount:3.2 discounts discounted discounting
advocate:3.- advocates advocating advocated
equivalent:3.- equivalents
moral:3.2 morals
explanation:3.1 explanations
comfort:3.2 comforting comforts comforted
rob:3.1 robbed robbing robs
establishment:3.2 establishments
external:3.3 externals
sharp:3.2 sharper sharpest sharps
temple:3.0 temples
trace:3.2 traces traced tracing
knife:3.0 knives knifed knifing knifes
thick:3.0 thicker thickest
silence:3.1 silenced silencing silences
regret:3.1 regrets regretted regretting
fool:3.1 fools fooled fooling
belt:3.1 belts belting belted
automatically:3.1
engaged:3.2
immediate:3.2
presidential:3.3
regularly:3.1
smoking:3.0
stable:3.2 stables stabler stabling
craft:3.2 crafts crafted crafting
commitment:3.1 commitments
bid:3.3 bids bade
clock:3.0 clocks clocked clocking
approval:3.2 approvals
accompany:3.2 accompanied accompanying accompanies
lion:3.0 lions
permission:3.1 permissions
researcher:3.2 researchers
opponent:3.3 opponents
transaction:3.- transactions
commissioner:3.- commissioners
urge:3.2 urged urges urging
childhood:3.1 childhoods
narrow:3.2 narrowed narrower narrowing narrows narrowest
percentage:3.3 percentages
miller:3.- millers
rough:3.2 rougher roughing roughed roughest
wolf:3.3 wolves wolfs
mouse:3.0 mice
assign:3.2 assigned assigning assigns
marry:3.1 marrying marries
sequence:3.2 sequences sequencing sequenced
philosophy:3.2 philosophies
reporter:3.0 reporters
pen:3.0 pens penned penning
deposit:3.2 deposits deposited depositing
bread:3.0 breads
clinical:3.4
organized:3.1
wealth:3.1
developer:3.- developers
bless:3.2 blessed blesses blest
kit:3.1 kits
jet:3.0 jets jetting jetted
lover:3.1 lovers
twist:3.2 twisted twists twisting
jury:3.3 juries
pot:3.2 pots potted potting
sacrifice:3.4 sacrifices sacrificed sacrificing
impress:3.1 impressed impressing impresses
resort:3.2 resorts resorted resorting
ford:3.- fords
execute:3.3 executed executing executes
hop:3.2 hopping hops hopped
hunter:3.1 hunters
breast:3.2 breasts breasted
tale:3.2 tales
educate:3.2 educated educating educates
predict:3.1 predicted predicting predicts
hanging:3.2 hangings
rid:3.2 ridding
gross:3.3 grossed grossing grosses grosser grossest
pride:3.1 prides prided
desert:3.1 deserted deserts deserting
resolve:3.2 resolved resolving resolves
surround:3.2 surrounded surrounds
coal:3.2 coals
recommendation:3.3 recommendations
import:3.3 imported imports importing
distribute:3.2 distributed distributing distributes
promotion:3.2 promotions
exception:3.3 exceptions
script:3.1 scripts scripted scripting
ceremony:3.2 ceremonies
virus:3.2 viruses
forum:3.- forums fora
tube:3.0 tubes
dancing:3.0
fairly:3.1
founded:3.-
inner:3.1
monthly:3.2
outstanding:3.2
porn:3.-
symbol:3.1 symbols
priest:3.2 priests
loose:3.1 loosing looser looses loosed
buddy:3.2 buddies
salary:3.3 salaries salaried
formula:3.2 formulas formulae
auto:3.- autos
celebrity:3.2 celebrities
maker:3.1 makers
nut:3.3 nuts nutting nutted
deck:3.3 decks decked decking
pace:3.2 paced pacing paces
pin:3.2 pins pinned pinning
incorporate:3.- incorporated incorporating incorporates
passion:3.2 passions
boundary:3.- boundaries
actress:3.2 actresses
membership:3.2 memberships
bull:3.2 bulls
superior:3.2 superiors
soil:3.2 soils soiled soiling
bang:3.2 banging bangs banged
crystal:3.- crystals
participant:3.2 participants
castle:3.1 castles
universal:3.3 universals
grey:3.0 greys greying
investor:3.3 investors
knight:3.- knights knighted
warn:3.2 warned warns
barely:3.2
dna:3.3
effectively:3.3
extensive:3.3
gallery:3.1
historic:3.2
initially:3.2
olympic:3.1
surrounding:3.2
vast:3.2
replacement:3.3 replacements
insist:3.2 insisted insists insisting
exhibit:3.3 exhibited exhibits exhibiting
adjust:3.1 adjusted adjusting adjusts
rocket:3.3 rockets rocketed rocketing
column:3.1 columns
infection:3.2 infections
poem:3.0 poems
creature:3.1 creatures
shield:3.3 shields shielding shielded
shine:3.1 shining shines shone shined
dish:3.0 dishes dishing dished
blast:3.3 blasting blasted blasts
reputation:3.2 reputations
landscape:3.1 landscapes landscaping landscaped
arrival:3.2 arrivals
uniform:3.1 uniforms uniformed
possession:3.2 possessions
bend:3.1 bent bending bends bended
cure:3.2 cured cures curing
uncle:3.0 uncles
dare:3.2 daring dared dares
illness:3.2 illnesses
exit:3.2 exits exited exiting
translate:3.2 translated translates translating
pose:3.3 posed poses posing
shout:3.1 shouting shouted shouts
bishop:3.2 bishops
transform:3.2 transformed transforming transforms
pipe:3.2 pipes piping piped
disaster:3.2 disasters
horror:3.1 horrors
stem:3.2 stems stemming stemmed
consistent:3.3
meanwhile:3.2
naturally:3.2
necessarily:3.3
pants:3.0
practical:3.2
primarily:3.2
regardless:3.3
soccer:3.0
temporary:3.2
alien:3.- aliens
snap:3.3 snapped snaps snapping
amendment:3.- amendments
palace:3.0 palaces
charm:3.2 charming charms charmed
inn:3.- innings inning inns
eagle:3.3 eagles
avenue:3.2 avenues
carrier:3.4 carriers
allege:3.4 alleged alleging alleges
freak:3.3 freaking freaks freaked
duke:3.- dukes
fort:3.- forts
rally:3.3 rallies rallied rallying
mood:3.1 moods
mortgage:3.3 mortgages mortgaged
theater:3.0 theaters
smooth:3.1 smoother smoothing smoothed smoothest smooths
impose:3.3 imposed imposing imposes
recognition:3.3 recognitions
extent:3.2 extents
translation:3.3 translations
rear:3.3 rearing reared rears
meter:3.1 meters metering metered
playoff:3.- playoffs
civilian:3.- civilians
innocent:3.2 innocents
atmosphere:3.2 atmospheres
anxiety:3.2 anxieties
audio:3.1
clothing:3.3
complicated:3.2
confused:3.1
everyday:3.0
fishing:3.0
healthcare:3.-
immigration:3.2
impressive:3.2
shortly:3.2
strongly:3.1
infrastructure:3.- infrastructures
output:3.3 outputs outputting
tail:3.3 tails tailed tailing
walker:3.3 walkers
bug:3.1 bugs bugging bugged
enhance:3.3 enhanced enhancing enhances
anger:3.2 angered angers angering
desk:3.0 desks
exposure:3.- exposures
phrase:3.2 phrases phrasing phrased
mechanism:3.4 mechanisms
elite:3.3 elites
float:3.1 floating floats floated
alarm:3.1 alarms alarming alarmed
vacation:3.0 vacations vacationing vacationed
friendship:3.1 friendships
integrate:3.3 integrated integrating integrates
sword:3.2 swords
pan:3.1 pans panned panning
offensive:3.2 offensives
pizza:3.0 pizzas
gray:3.0 grays graying
colleague:3.3 colleagues
essay:3.1 essays
racist:3.3 racists
curve:3.2 curves curved curving
trash:3.2 trashed trashing trashes
sexy:3.3 sexiest sexier
dominate:3.3 dominated dominating dominates
alliance:3.3 alliances
sue:3.3 sued suing sues
awful:3.1
carefully:3.0
elsewhere:3.1
pa:3.3
poverty:3.2
qualified:3.2
ridiculous:3.2
sensitive:3.3
violent:3.1
recruit:3.3 recruiting recruited recruits
reduction:3.2 reductions
crop:3.2 crops cropped cropping
segment:3.3 segments segmented
lieutenant:3.- lieutenants
imply:3.3 implies implied implying
narrative:3.2 narratives
hungry:3.0 hungrier
dust:3.1 dusted dusting dusts
characteristic:3.2 characteristics
frequency:3.2 frequencies
hack:3.4 hacking hacked hacks
gym:3.2 gyms
rapid:3.2 rapids
shade:3.1 shades shading shaded
compound:3.2 compounds compounded compounding
sustain:3.3 sustained sustaining sustains
grave:3.2 graves gravest graver
preparation:3.2 preparations
relax:3.1 relaxing relaxes
adapt:3.2 adapted adapting adapts
collapse:3.2 collapsed collapsing collapses
administrative:3.3
alongside:3.3
curious:3.2
enforcement:3.-
formal:3.2
math:3.0
olympics:3.0
photography:3.1
respectively:3.-
silent:3.2
successfully:3.1
unusual:3.1
exam:3.1 exams
exhibition:3.1 exhibitions
ward:3.2 wards warding warded
telephone:3.0 telephones telephoned telephoning
mini:3.- minis
privilege:3.3 privileged privileges privileging
pour:3.1 pouring poured pours
qualify:3.2 qualifying qualifies
spy:3.0 spies spying spied
alert:3.3 alerts alerted alerting
raid:3.- raids raided raiding
withdraw:3.3 withdrawn withdrew withdrawing withdraws
weigh:3.1 weighing weighed weighs
fiction:3.1 fictions
yield:3.3 yields yielded yielding
gentleman:3.2 gentlemen
stare:3.2 staring stared stares
mum:3.0 mums
ugly:3.0 ugliest uglier
justify:3.3 justified justifying justifies
drill:3.1 drilling drills drilled
bullet:3.2 bullets
suspend:3.3 suspended suspending suspends
refugee:3.3 refugees
provision:3.3 provisions provisioning provisioned
shore:3.1 shores shoring shored
accomplish:3.2 accomplished accomplishing accomplishes
brush:3.0 brushes brushed brushing
ratio:3.- ratios
tissue:3.2 tissues
currency:3.2 currencies
polish:3.3 polished polishing polishes
jacket:3.0 jackets jacketed
stomach:3.1 stomachs
impression:3.2 impressions
liquid:3.2 liquids
awareness:3.2
badly:3.1
concrete:3.3
deeply:3.1
happiness:3.1
horrible:3.2
jimmy:3.-
retired:3.1
savings:3.3
brave:3.1 braves bravest braver braved braving
forgive:3.2 forgiven forgiving forgave forgives
romantic:3.1 romantics
bench:3.1 benches
memorial:3.3 memorials
architecture:3.1 architectures
tourist:3.1 tourists
satellite:3.2 satellites
detect:3.3 detected detecting detects
donate:3.3 donated donating donates
entrance:3.1 entrances entranced entrancing
robot:3.2 robots
android:3.- androids
flip:3.3 flipped flipping flips flipper flippers
specialist:3.2 specialists
embrace:3.3 embraced embracing embraces
jay:3.- jays
premium:3.- premiums
activist:3.- activists
distinguish:3.2 distinguished distinguishing distinguishes
boring:3.0
confident:3.1
electricity:3.2
helpful:3.1
naked:3.2
strategic:3.2
swimming:3.0
welfare:3.3
inspiration:3.1 inspirations
alter:3.3 altered altering alters
input:3.3 inputs inputting
dump:3.2 dumped dumping dumps
lean:3.2 leaning leaned leans leaner leant
odd:3.3 oddest odder
venture:3.3 ventures ventured venturing
liberty:3.1 liberties
recipe:3.3 recipes
react:3.2 reacted reacting reacts
favour:3.1 favoured favours favouring
bureau:3.2 bureaus bureaux
bow:3.2 bows bowed bowing
holder:3.3 holders
lyric:3.1 lyrics
tongue:3.2 tongues tongued
yell:3.2 yelling yelled yells
buck:3.- bucks bucking bucked
butter:3.0 butters buttered
dismiss:3.3 dismissed dismissing dismisses
modify:3.2 modified modifying modifies
representation:3.- representations
celebration:3.0 celebrations
routine:3.2 routines
morgan:3.- morgans
communist:3.- communists
airline:3.2 airlines
restrict:3.2 restricted restricting restricts
communicate:3.1 communicating communicated communicates
juice:3.0 juices juicing juiced
foster:3.- fostering fostered fosters
sweep:3.3 swept sweeping sweeps
devil:3.3 devils deviled
shelter:3.2 shelters sheltered sheltering
govern:3.2 governing governed governs
rat:3.0 rats ratting ratted
utility:3.3 utilities
stake:3.3 stakes staked staking
stamp:3.1 stamps stamped stamping
stroke:3.3 strokes stroking stroked
ease:3.3 eased easing eases
pit:3.2 pits pitted pitting
afterwards:3.2
alright:3.1
behalf:3.2
disappointed:3.1
economics:3.2
efficient:3.2
electrical:3.2
essentially:3.3
hockey:3.1
lab:3.2
nervous:3.1
newly:3.2
ordinary:3.2
rarely:3.2
whoever:3.2
illustrate:3.3 illustrated illustrates illustrating
duck:3.1 ducks ducking ducked
innovation:3.3 innovations
derive:3.2 derived derives deriving
attribute:3.3 attributed attributes attributing
dean:3.- deans
assure:3.3 assured assures assuring
colonel:3.- colonels
evolution:3.3 evolutions
restriction:3.3 restrictions
cricket:3.1 crickets
venue:3.3 venues
prospect:3.3 prospects prospecting
physician:3.3 physicians
provider:3.- providers
grass:3.0 grasses grassed
consume:3.2 consumed consuming consumes
assess:3.3 assessed assessing assesses
owe:3.2 owed owes
remote:3.1 remotest
con:3.4 cons conned conning
fate:3.3 fated fates
ambassador:3.3 ambassadors
evolve:3.3 evolved evolving evolves
consent:3.3 consented consenting consents
concentrate:3.1 concentrated concentrating concentrates
beg:3.1 begging begged begs
scary:3.2 scariest scarier
skip:3.3 skipped skipping skips
sake:3.1 sakes
loop:3.- loops looping looped
fame:3.3 famed
photographer:3.1 photographers
composition:3.2 compositions
lifetime:3.3 lifetimes
manufacture:3.3 manufactured manufactures
peer:3.3 peers peering peered
organic:3.2 organics
fold:3.2 folded folding folds
chill:3.4 chilling chilled chills
possess:3.2 possessed possesses possessing
dramatic:3.2
lately:3.2
whereas:3.3
dealer:3.2 dealers
boom:3.2 booming booms boomed
residence:3.3 residences
domain:3.- domains
laboratory:3.2 laboratories
fancy:3.1 fancied fancies fancier fanciest fancying fanciers
spare:3.3 spared spares sparing
certificate:3.3 certificates certificated
discipline:3.3 disciplines disciplined disciplining
efficiency:3.2 efficiencies
treaty:3.3 treaties
margin:3.3 margins
substance:3.3 substances
funeral:3.2 funerals
flame:3.3 flames flaming flamed
comprise:3.4 comprising comprises comprised
summary:3.1 summaries
patch:3.3 patches patched patching
announcement:3.2 announcements
lecture:3.2 lectures lecturing lectured
trailer:3.3 trailers
bake:3.1 baked baking bakes
spiritual:3.2 spirituals
fundamental:3.3 fundamentals
tunnel:3.3 tunnels tunneling tunnelling tunneled
poster:3.0 posters
fence:3.1 fences fencing fenced
tackle:3.3 tackles tackling tackled
potato:3.0 potatoes
pope:3.- popes
buyer:3.2 buyers
publisher:3.2 publishers
archive:3.- archives archived archiving
borrow:3.0 borrowed borrowing borrows borrowings
rebel:3.3 rebels rebelled rebelling
annoying:3.1
congratulations:3.-
crap:3.-
decent:3.3
downtown:3.1
forth:3.2
insane:3.2
nowhere:3.2
ownership:3.-
poetry:3.2
rugby:3.1
sudden:3.1
lease:3.3 leased leasing leases
toilet:3.0 toilets
behaviour:3.1 behaviours
resist:3.2 resisted resisting resists
calculate:3.2 calculated calculating calculates
divorce:3.3 divorces divorcing
cookie:3.0 cookies
smash:3.3 smashed smashing smashes
silly:3.1 silliest sillier
rival:3.3 rivals rivaled rivaling rivalled rivalling
overcome:3.2 overcoming overcame overcomes
arise:3.2 arose arising arises arisen
snake:3.0 snakes snaked snaking
pole:3.2 poles poling
worship:3.3 worshipped worshipping worshiped worships worshiping
patent:3.- patents patented patenting
disability:3.2 disabilities
outfit:3.3 outfits outfitted outfitting
entertain:3.2 entertaining entertained entertains
consideration:3.2 considerations
capability:3.3 capabilities
creek:3.3 creeks
ranger:3.3 rangers
bully:3.3 bullying bullied bullies
database:3.3 databases
brick:3.2 bricks bricked
radical:3.3 radicals
compose:3.2 composed composing composes
exclude:3.3 excluding excluded excludes
beast:3.2 beasts
scan:3.2 scanning scans scanned
abroad:3.1
atlantic:3.2
bye:3.0
damaged:3.2
equally:3.2
fitness:3.2
intense:3.2
makeup:3.-
occasionally:3.2
physics:3.2
potentially:3.3
subsequent:3.-
visible:3.2
yep:3.-
fraud:3.3 frauds
presentation:3.2 presentations
terminal:3.2 terminals
legacy:3.4 legacies
warrant:3.- warrants warranted warranting
runner:3.1 runners
strengthen:3.2 strengthening strengthened strengthens
strain:3.2 strains strained straining
poison:3.2 poisoning poisoned poisons poisonings
guardian:3.- guardians
concentration:3.2 concentrations
petition:3.- petitions petitioned petitioning
virgin:3.- virgins
railroad:3.2 railroads railroading railroaded
punishment:3.2 punishments
barrier:3.3 barriers
variation:3.3 variations
inquiry:3.2 inquiries
oxford:3.- oxfords
compromise:3.2 compromised compromising compromises
fortune:3.1 fortunes
destination:3.2 destinations
franchise:3.- franchises franchising franchised
progressive:3.1 progressives
scratch:3.2 scratching scratched scratches
melt:3.2 melting melted melts
commonly:3.2
defensive:3.-
hence:3.4
increasingly:3.2
incredibly:3.2
suitable:3.1
thirty:3.0
valid:3.3
vital:3.3
whilst:3.4
observation:3.2 observations
tribe:3.3 tribes
violation:3.- violations
portrait:3.1 portraits
organ:3.2 organs
cigarette:3.1 cigarettes
consult:3.3 consulting consulted consults
resign:3.3 resigned resigning resigns
intervention:3.- interventions
drain:3.3 drained draining drains
charter:3.4 chartered charters chartering
honey:3.1 honeys
daddy:3.0 daddies
lend:3.1 lending lent lends
transmission:3.3 transmissions
luxury:3.2 luxuries
costume:3.3 costumes costumed costuming
glory:3.2 glories
remark:3.2 remarks remarked remarking
mature:3.3 matured maturing matures
pig:3.0 pigs
equip:3.3 equipped equipping equips
fleet:3.3 fleets
pregnancy:3.- pregnancies
documentary:3.2 documentaries
engagement:3.3 engagements
signature:3.2 signatures
spider:3.2 spiders
drum:3.0 drums drumming drummed
agriculture:3.2
commerce:3.3
cop:3.0
genuine:3.3
merely:3.2
survival:3.2
regime:3.3 regimes
passage:3.1 passages
bean:3.0 beans
butt:3.- butts butting butted
arena:3.3 arenas
acre:3.4 acres
manual:3.3 manuals
coordinate:3.- coordinates coordinated coordinating
logic:3.2 logics
epic:3.- epics
faculty:3.3 faculties
cruise:4.1 cruising cruises cruised
dose:4.3 doses dosing dosed
removal:4.- removals
follower:4.3 followers
bias:4.- biased biases biasing
poet:4.2 poets
acquisition:4.3 acquisitions
intellectual:4.3 intellectuals
scenario:4.4 scenarios
automatic:4.1 automatics
slight:4.2 slightest slighted slights
heritage:4.3 heritages
parallel:4.- parallels paralleled paralleling
recognise:4.2 recognised recognises recognising
hug:4.1 hugs hugging hugged
panic:4.1 panicked panicking panics
ash:4.3 ashes
servant:4.3 servants
breed:4.2 bred breeds
absence:4.2 absences
blade:4.3 blades
pension:4.3 pensions
evaluate:4.3 evaluated evaluating evaluates
asleep:4.1
cd:4.0
comprehensive:4.3
destruction:4.2
doc:4.2
extraordinary:4.2
headquarters:4.3
privacy:4.2
roughly:4.1
tension:4.2 tensions tensioned tensioning
affiliate:4.- affiliated affiliates
leather:4.1 leathers
auction:4.- auctions auctioned auctioning
weed:4.3 weeds weeding weeded
genius:4.3 geniuses
rifle:4.- rifles rifled rifling
resume:4.3 resumed resumes resuming
vegetable:4.0 vegetables
flee:4.3 fled fleeing flees
punish:4.2 punished punishing punishes
insight:4.2 insights
ram:4.3 rams rammed ramming
bubble:4.2 bubbles bubbling bubbled
missile:4.3 missiles
wipe:4.3 wiped wiping wipes
classify:4.2 classified classifying classifies classifieds
assignment:4.2 assignments
triple:4.- tripled triples tripling
creator:4.2 creators
galaxy:4.- galaxies
vocal:4.- vocals
bind:4.3 binding binds bindings
donation:4.3 donations
density:4.- densities
corruption:4.3 corruptions
robin:4.1 robins
cow:4.0 cows cowed
apologize:4.1 apologized apologizing apologizes
cotton:4.2 cottons
hint:4.3 hints hinted hinting
regulate:4.3 regulated regulating regulates
shed:4.3 sheds shedding
entity:4.- entities
variable:4.- variables
torture:4.3 tortured torturing tortures
cant:4.- canted
musician:4.0 musicians
teenager:4.1 teenagers
logo:4.2 logos
viewer:4.3 viewers
barrel:4.2 barrels barreled barreling barrelled
chemistry:4.2
consumption:4.2
gorgeous:4.2
grateful:4.1
ought:4.-
tennis:4.0
twelve:4.0
measurement:4.2 measurements
clinic:4.2 clinics
throat:4.3 throats
judgment:4.2 judgments
spray:4.3 sprayed spraying sprays
scholar:4.2 scholars
cave:4.2 caves caved caving
romance:4.1 romances
default:4.- defaults defaulted defaulting
examination:4.2 examinations
pile:4.1 piles piled piling
registration:4.2 registrations
execution:4.3 executions
mall:4.1 malls
negotiate:4.2 negotiated negotiating negotiates
negotiation:4.2 negotiations
violate:4.3 violated violating violates
contractor:4.4 contractors
pill:4.1 pills pilling
upload:4.2 uploaded uploading uploads
undertake:4.3 undertaken undertaking undertook undertakes undertakings
moderate:4.2 moderated moderates moderating
instant:4.1 instants
dive:4.2 dove dives doves dived
inspector:4.3 inspectors
exceed:4.3 exceeded exceeding exceeds
commonwealth:4.3 commonwealths
calendar:4.1 calendars
offense:4.3 offenses
insult:4.3 insulting insults insulted
fluid:4.3 fluids
clue:4.1 clues clued
implementation:4.- implementations
lung:4.2 lungs
colony:4.- colonies
agricultural:4.2
delicious:4.0
genetic:4.2
glasses:4.0
rapidly:4.2
upcoming:4.-
agenda:4.2 agendas
disturb:4.1 disturbing disturbed disturbs
weakness:4.2 weaknesses
defender:4.2 defenders
riot:4.- riots rioting rioted
jam:4.1 jams jammed jamming
outline:4.2 outlined outlines outlining
shark:4.- sharks
verse:4.3 verses
toe:4.1 toes toed toeing
equity:4.3 equities
dimension:4.3 dimensions
workshop:4.2 workshops
compensation:4.3 compensations
beam:4.3 beams beaming beamed
lifestyle:4.1 lifestyles
convict:4.4 convicted convicts convicting
pupil:4.2 pupils
participation:4.3 participations
sauce:4.1 sauces
analyze:4.2 analyzed analyzing analyzes
explosion:4.2 explosions
demon:4.- demons
obligation:4.3 obligations
framework:4.- frameworks
motivate:4.2 motivated motivating motivates
bee:4.0 bees
undergo:4.2 undergoing underwent undergone undergoes
billy:4.-
conservation:4.2
constitutional:4.-
elementary:4.0
ethnic:4.3
greatly:4.1
guidance:4.2
mechanical:4.2
precious:4.2
prominent:4.2
residential:4.2
substantial:4.2
wildlife:4.2
wooden:4.1
piano:4.0 pianos
chef:4.1 chefs
horn:4.2 horns horned horning
rick:4.- ricks
curse:4.1 cursed cursing curses
candy:4.0 candies candied
perceive:4.3 perceived perceives perceiving
powder:4.2 powdered powders
differ:4.2 differs differing differed
purple:4.0 purples
sole:4.- soles soled
tire:4.2 tires
collaboration:4.4 collaborations
slam:4.3 slams slammed slamming
dialogue:4.2 dialogues
treasure:4.1 treasures treasured
feedback:4.3 feedbacks
bust:4.2 busted busting busts
summit:4.2 summits
cock:4.- cocks cocked cocking
headline:4.2 headlines headlining headlined
steady:4.2 steadied steadier steadying
cape:4.- capes
goodbye:4.- goodbyes
menu:4.1 menus
pat:4.- pats patting patted
grain:4.3 grains grained
substitute:4.2 substituted substitutes substituting
aggressive:4.2
apparent:4.2
courage:4.2
desperate:4.2
diversity:4.4
humanity:4.2
legislative:4.3
ongoing:4.-
painful:4.2
sufficient:4.2
underground:4.3
versus:4.3
virtual:4.2
invent:4.1 invented inventing invents
lens:4.- lenses lensing
lap:4.3 laps lapping lapped
detective:4.2 detectives
interpretation:4.3 interpretations
nightmare:4.3 nightmares
attraction:4.2 attractions
arsenal:4.- arsenals
anticipate:4.3 anticipated anticipating anticipates
abortion:4.- abortions
plug:4.2 plugs plugged plugging
hammer:4.2 hammered hammers hammering
nominate:4.- nominated nominating nominates
specify:4.3 specified specifies specifying
greet:4.0 greeting greetings greeted greets
dawn:4.3 dawned dawning dawns
palm:4.2 palms palmed
controversy:4.3 controversies
frequent:4.2 frequented frequenting frequents
jazz:4.2 jazzed
assumption:4.3 assumptions
burden:4.2 burdens burdened burdening
stack:4.3 stacked stacks stacking
leaf:4.0 leafs leafed leafing
metre:4.1 metres
installation:4.- installations
socialist:4.- socialists
preference:4.2 preferences
beef:4.0 beefing beefed beefs
laptop:4.3 laptops
slot:4.2 slots slotted slotting
noble:4.3 nobles noblest nobler
amongst:4.3
biological:4.3
discrimination:4.2
dynamic:4.3
footage:4.-
literary:4.2
midnight:4.1
psychology:4.3
stability:4.3
unlikely:4.2
collective:4.- collectives
burst:4.2 bursts bursting
rider:4.3 riders
spark:4.3 sparks sparked sparking
lodge:4.2 lodged lodging lodges lodgings
globe:4.1 globes
quest:4.4 quests questing
involvement:4.3 involvements
opera:4.0 operas
sandwich:4.0 sandwiches sandwiched
architect:4.2 architects
clay:4.- clays
spectrum:4.- spectra spectrums
organize:4.1 organizing organizes
extract:4.3 extracted extracts extracting
bloody:4.3 bloodied bloodiest
genre:4.3 genres
intent:4.3 intents
specialize:4.2 specialized specializing specializes
cooperation:4.3
darkness:4.2
hardware:4.3
partly:4.1
physically:4.1
racial:4.2
similarly:4.2
talented:4.2
wisdom:4.1
outlet:4.3 outlets
icon:4.3 icons
dependent:4.2 dependents
prompt:4.3 prompted prompting prompts prompter
echo:4.5 echoes echoed echoing echos
bleed:4.2 bleeding bled bleeds
sweat:4.1 sweating sweats sweated
surgeon:4.2 surgeons
particle:4.3 particles
tactic:4.5 tactics
rub:4.3 rubbing rubbed rubs
copyright:4.2 copyrighted copyrights
perception:4.3 perceptions
heal:4.2 healed heals
admission:4.2 admissions
medication:4.3 medications
protocol:4.- protocols
scholarship:4.2 scholarships
conversion:4.3 conversions
seize:4.2 seized seizing seizes
arrow:4.2 arrows
pirate:4.3 pirates pirated pirating
enforce:4.3 enforced enforcing enforces
dot:4.2 dots dotted dotting
scope:4.2 scopes scoping scoped
bin:4.2 bins binned binning
dip:4.3 dipped dipping dips
cease:4.3 ceased ceases ceasing
swim:4.0 swam swims swum
rage:4.2 raging raged rages
companion:4.2 companions
mechanic:4.2 mechanics
tribute:4.- tributes
worthy:4.2 worthies
canal:4.2 canals
brake:4.1 brakes braking braked
guideline:4.3 guidelines
bass:4.- basses
grip:4.3 grips gripping gripped
forecast:4.2 forecasts forecasting forecasted
awkward:4.2
disabled:4.2
distinct:4.-
eligible:4.3
fifty:4.0
furniture:4.1
intelligent:4.1
overseas:4.1
reliable:4.2
remarkable:4.2
trophy:4.3 trophies
criticize:4.1 criticized criticizing criticizes
retire:4.1 retiring retires
absorb:4.2 absorbed absorbing absorbs
bold:4.2 bolder boldest
emperor:4.2 emperors
chick:4.- chicks
fulfill:4.3 fulfilled fulfilling fulfills fulfils
supplement:4.3 supplements supplemented supplementing
conspiracy:4.- conspiracies
strict:4.0 stricter strictest
deem:4.3 deemed deems deeming
slice:4.1 slices sliced slicing
competitor:4.2 competitors
tablet:4.2 tablets
span:4.3 spanning spans spanned
pie:4.2 pies
ingredient:4.2 ingredients
activate:4.- activated activating activates
laser:4.3 lasers
pad:4.3 pads padded padding
dual:4.- duals
miracle:4.2 miracles
fade:4.2 faded fading fades
reign:4.- reigns reigning reigned
certify:4.3 certified certifying certifies
motivation:4.2 motivations
stab:4.3 stabbed stabbing stabs stabbings
wealthy:4.3 wealthiest wealthier
insert:4.- inserted inserting inserts
retreat:4.3 retreated retreating retreats
throne:4.- thrones
mineral:4.2 minerals
heel:4.2 heels heeled
patrol:4.2 patrols patrolling patrolled
oak:4.1 oaks
garage:4.1 garages
amateur:4.4 amateurs
pepper:4.1 peppers peppered peppering
crucial:4.3
experimental:4.-
gulf:4.-
odds:4.-
peaceful:4.1
prevention:4.3
publicly:4.2
revenge:4.3
tourism:4.2
pussy:4.- pussies
merchant:4.2 merchants
harvest:4.1 harvested harvesting harvests
terror:4.2 terrors
suspension:4.4 suspensions
whip:4.3 whipped whipping whips
induce:4.5 induced inducing induces
consultant:4.3 consultants
phenomenon:4.2 phenomena
kidnap:4.- kidnapped kidnapping kidnappings kidnaps
breach:4.- breached breaches breaching
copper:4.3 coppers
scout:4.- scouts scouting scouted
federation:4.- federations
monkey:4.0 monkeys
quantity:4.2 quantities
conviction:4.4 convictions
behave:4.2 behaved behaving behaves
initiate:4.- initiated initiating initiates
evaluation:4.3 evaluations
bounce:4.2 bouncing bounced bounces
classroom:4.0 classrooms
administrator:4.- administrators
terrify:4.1 terrifying terrified terrifies
radiation:4.2 radiations
helicopter:4.3 helicopters
transformation:4.2 transformations
interact:4.2 interacting interacts interacted
renew:4.2 renewed renewing renews
condemn:4.3 condemned condemning condemns
sail:4.3 sailed sails
dam:4.1 dams dammed damming
acceptable:4.1
chaos:4.2
corps:4.4
earnings:4.3
hilarious:4.3
psychological:4.2
stunning:4.2
wherever:4.2
interpret:4.3 interpreted interpreting interprets
bump:4.2 bumps bumped bumping
sack:4.3 sacked sacks sacking
revise:4.2 revised revising revises
surrender:4.3 surrendered surrendering surrenders
invasion:4.2 invasions
occupation:4.1 occupations
villa:4.3 villas
departure:4.2 departures
utilize:4.3 utilized utilizing utilizes
baker:4.2 bakers
elephant:4.1 elephants
reception:4.2 receptions
mainstream:4.- mainstreaming
taxi:4.0 taxis taxiing
wrestle:4.- wrestling wrestled wrestles
deploy:4.- deployed deploying deploys
cinema:4.0 cinemas
equality:4.2 equalities
yea:4.- yeas
carpet:4.2 carpets carpeting carpeted
grind:4.- grinding grinds grinded
warren:4.- warrens
grandfather:4.0 grandfathers grandfathered
accent:4.2 accents accented
nomination:4.3 nominations
arc:4.- arcs arcing
controller:4.- controllers
apology:4.2 apologies
earthquake:4.1 earthquakes
mercy:4.3 mercies
lonely:4.0 loneliest lonelier
doll:4.0 dolls dolled
neighbour:4.0 neighbours neighbouring
autumn:4.0
classical:4.2
fiscal:4.3
homeless:4.2
mutual:4.2
oral:4.2
virtually:4.3
khan:4.- khans
suite:4.- suites
bud:4.3 buds budding
explode:4.3 exploded exploding explodes
rude:4.0 rudest ruder
ai:4.- ais
coalition:4.3 coalitions
corrupt:4.3 corrupted corrupting corrupts
liability:4.- liabilities
notion:4.2 notions
dine:4.- dining dined dines
spoil:4.2 spoiled spoils spoiling spoilt
chili:4.1 chile chiles chillies chilies
lesbian:4.- lesbians
neutral:4.2 neutrals
inspection:4.2 inspections
sketch:4.3 sketches sketching sketched
scare:4.2 scares scaring
scandal:4.3 scandals
rumor:4.1 rumors rumored
mama:4.3 mamas
stir:4.2 stirring stirred stirs stirrings
proportion:4.2 proportions proportioned
lazy:4.0 laziest lazier
disagree:4.1 disagreed disagrees disagreeing
exploit:4.3 exploited exploits exploiting
container:4.1 containers
treasury:4.- treasuries
ceiling:4.3 ceilings
serial:4.3 serials
nest:4.- nests nesting nested
verify:4.- verified verifying verifies
prediction:4.1 predictions
considerable:4.2
conventional:4.3
designated:4.-
dvd:4.0
enormous:4.1
nevertheless:4.2
outer:4.2
oxygen:4.2
racism:4.3
seventh:4.-
ye:4.-
cowboy:4.- cowboys
slap:4.3 slapped slapping slaps
pledge:4.- pledged pledges pledging
divine:4.2 divines divining
parade:4.3 parades paraded parading
syndrome:4.2 syndromes
prohibit:4.3 prohibited prohibits prohibiting
dancer:4.1 dancers
entrepreneur:4.3 entrepreneurs
imagination:4.1 imaginations
authorize:4.3 authorized authorizing authorizes
rod:4.- rods
confront:4.3 confronted confronting confronts
cartoon:4.0 cartoons cartooning
myth:4.2 myths
analyst:4.3 analysts
rebuild:4.2 rebuilding rebuilt rebuilds
compel:4.4 compelling compelled compels
diagnosis:4.- diagnoses
toxic:4.3 toxics
demonstration:4.2 demonstrations
backup:4.3 backups
excess:4.2 excesses
tier:4.- tiers tiered
admire:4.1 admired admiring admires
disc:4.2 discs
ultra:4.- ultras
usage:4.2 usages
cage:4.2 cages caged caging
hood:4.3 hoods
rubber:4.2 rubbers
ion:4.- ions
accuracy:4.2
artificial:4.1
beneath:4.2
consistently:4.-
dirt:4.2
diverse:4.2
exclusively:4.3
formerly:4.3
functional:4.3
isolated:4.4
jealous:4.2
municipal:4.-
naval:4.3
popularity:4.3
sacred:4.2
terrorism:4.2
terry:4.-
animation:4.2 animations
valve:4.- valves
fever:4.0 fevers fevered
facilitate:4.3 facilitated facilitating facilitates
pronounce:4.1 pronounced pronouncing pronounces
bolt:4.3 bolts bolted bolting
commentary:4.- commentaries
casual:4.2 casuals
alternate:4.3 alternating alternates alternated
shave:4.2 shaved shaving shaven shaves shavings
forbid:4.1 forbidden forbids forbidding forbade
feminist:4.- feminists
pearl:4.3 pearls
nasty:4.2 nastiest nastier
trainer:4.3 trainers
elder:4.- elders
await:4.3 awaiting awaited awaits
completion:4.3 completions
merit:4.5 merits merited
banner:4.- banners
cliff:4.2 cliffs
healing:4.2 healings
blessing:4.2 blessings
seller:4.3 sellers
pioneer:4.4 pioneers pioneering pioneered
rope:4.1 ropes roped roping
toss:4.2 tossed tossing tosses
constitute:4.2 constitutes constituted constituting
dock:4.3 docks docking docked
blend:4.2 blended blending blends
drown:4.2 drowning drowned drowns drownings
corn:4.0 corning corned corns
anchor:4.3 anchored anchors anchoring
actively:4.3
controversial:4.2
differently:4.1
disgusting:4.2
dj:4.2
dominant:4.4
furthermore:4.2
graphic:4.2
instantly:4.3
legendary:4.3
outdoor:4.2
pub:4.2
regulatory:4.5
subsequently:4.-
unexpected:4.2
bare:4.2 baring bared bares barest
buzz:4.3 buzzing buzzed buzzes
receiver:4.- receivers
witch:4.- witches
wreck:4.3 wrecked wrecking wrecks
cherry:4.3 cherries
algorithm:4.- algorithms
incentive:4.3 incentives
profession:4.2 professions
gospel:4.- gospels
integration:4.5 integrations
cluster:4.- clusters clustered clustering
lobby:4.3 lobbying lobbied lobbies
fry:4.1 fries frying
submission:4.- submissions
sensor:4.- sensors
loser:4.- losers
blanket:4.1 blankets blanketed blanketing
deadly:4.2 deadliest deadlier
handsome:4.0 handsomest
statue:4.1 statues
exploration:4.2 explorations
lightning:4.2 lightnings
punk:4.- punks
rap:4.1 rapping raps rapped
glove:4.1 gloves gloved
cope:4.3 coping coped copes
spur:4.3 spurs spurred spurring
emission:4.- emissions
escort:4.- escorted escorts escorting
clever:4.0 cleverest cleverer
chop:4.3 chopped chops chopping
soap:4.1 soaps
pierce:4.- piercing pierced piercings pierces
interface:4.- interfaces interfacing interfaced
compute:4.3 computing computed computes
defendant:4.- defendants
bronze:4.2 bronzes bronzed
classification:4.3 classifications
accidentally:4.2
affordable:4.3
biology:4.2
bobby:4.-
briefly:4.2
custody:4.-
integrity:4.-
legitimate:4.3
magical:4.2
pleasant:4.1
productive:4.2
safely:4.2
unemployment:4.2
unity:4.-
useless:4.2
spill:4.1 spilled spilling spills spilt
jurisdiction:4.4 jurisdictions
lawsuit:4.3 lawsuits
lamp:4.1 lamps
tan:4.3 tanner tanning tans tanners
flesh:4.3 fleshed fleshing
brook:4.- brooks
unlock:4.3 unlocked unlocking unlocks
teammate:4.2 teammates
transit:4.4 transits transiting
chuck:4.- chucked chucking chucks
grid:4.- grids
visa:4.2 visas
wallet:4.1 wallets
revolutionary:4.3 revolutionaries
hurricane:4.- hurricanes
portfolio:4.- portfolios
equation:4.3 equations
sanction:4.- sanctions sanctioned sanctioning
invitation:4.2 invitations
diary:4.1 diaries
drone:4.- drones droning
discharge:4.3 discharged discharges discharging
mixture:4.3 mixtures
limitation:4.2 limitations
bitter:4.2 bitterest
ken:4.- kens
flaw:4.3 flaws flawed
ballot:4.3 ballots balloting
legislature:4.3 legislatures
premiere:4.- premieres
console:4.3 consoles consoling consoled
insect:4.1 insects
shelf:4.0 shelves
blank:4.0 blanks blanked blanking
implication:4.3 implications
confuse:4.1 confusing confuses
harbor:4.2 harbors harboring harbored
humble:4.3 humbled humbling humbles humblest
testimony:4.3 testimonies
continuous:4.2
correctly:4.1
criteria:4.4
gradually:4.1
gravity:4.-
identical:4.3
legally:4.2
nonsense:4.2
operational:4.-
phoenix:4.2
repeatedly:4.2
slavery:4.2
vulnerable:4.-
testify:4.3 testified testifying testifies
grocery:4.- groceries
orient:4.- oriented orienting
abstract:4.2 abstracts abstracted abstracting
salad:4.0 salads
aunt:4.0 aunts
audit:4.3 audits auditing audited
overlook:4.3 overlooked overlooking overlooks
beta:4.- betas
assemble:4.3 assembled assembling assembles
cargo:4.- cargoes cargos
mandate:4.- mandated mandates mandating
distract:4.3 distracted distracting distracts
victor:4.- victors
opt:4.- opted opting opts
endure:4.2 enduring endured endures
cheek:4.1 cheeks cheeked
census:4.- censuses
hurry:4.0 hurried hurrying hurries
awake:4.0 awoke awoken awakes
rabbit:4.0 rabbits
wright:4.- wrights
couch:4.0 couches couched
bulk:4.4 bulking bulked
marvel:4.4 marvels marveled marvelled marveling
hawk:4.- hawks hawking
loyalty:4.2 loyalties
resemble:4.2 resembles resembling resembled
cabin:4.2 cabins
bargain:4.1 bargaining bargains bargained
puzzle:4.2 puzzles puzzled puzzling
pine:4.3 pines pining
steer:4.3 steering steered steers
offend:4.3 offended offending offends
basement:4.2 basements
slope:4.2 slopes sloping sloped
sheriff:4.2 sheriffs
rig:4.- rigged rigging rigs
snack:4.1 snacks snacking
fiber:4.3 fibers
starter:4.- starters
haunt:4.2 haunted haunting haunts
earl:4.- earls
beard:4.2 bearded beards
turner:4.- turners
transmit:4.3 transmitted transmitting transmits
depart:4.2 departed departing departs
additionally:4.3
bored:4.1
chronic:4.-
forty:4.0
generous:4.2
loyal:4.2
marijuana:4.-
mentally:4.2
patience:4.2
pollution:4.0
precisely:4.3
radar:4.3
solely:4.-
wireless:4.-
yoga:4.2
fabric:4.3 fabrics
humor:4.2 humors humored
tender:4.3 tenders tendered tendering
shooter:4.- shooters
ace:4.- aces aced
tragedy:4.2 tragedies
goat:4.3 goats
vaccine:4.3 vaccines
marathon:4.3 marathons
illustration:4.3 illustrations
confusion:4.2 confusions
gentle:4.1 gentler gentlest
liver:4.2 livers
swallow:4.1 swallowed swallowing swallows
stain:4.3 stained stains staining
ridge:4.3 ridges ridged
emphasis:4.2 emphases
portray:4.4 portrayed portraying portrays
counsel:4.5 counsels counseled counselled
warehouse:4.- warehouses warehousing
stair:4.1 stairs
render:4.4 rendered renders
deadline:4.2 deadlines
advisory:4.4 advisories
administer:4.- administered administering administers
suburb:4.3 suburbs
arch:4.3 arches arched arching
roast:4.1 roasted roasting roasts
soup:4.0 soups souped
reinforce:4.3 reinforced reinforcing reinforces
inventory:4.- inventories inventoried
disclose:4.- disclosed disclosing discloses
infant:4.3 infants
thumb:4.2 thumbs thumbing thumbed
anytime:4.-
bacteria:4.-
beside:4.0
coastal:4.2
destiny:4.3
distant:4.2
electronics:4.3
ethics:4.-
excitement:4.2
graphics:4.2
nerve:4.3
overnight:4.2
partially:4.-
practically:4.3
respective:4.-
sandy:4.1
sheep:4.0
situated:4.-
sustainable:4.4
threatening:4.2
tobacco:4.2
uncomfortable:4.1
widespread:4.2
explosive:4.3 explosives
reminder:4.3 reminders
indication:4.- indications
identification:4.3 identifications
adoption:4.3 adoptions
harsh:4.- harsher harshest
pursuit:4.3 pursuits
whale:4.2 whales
metro:4.- metros
subscribe:4.- subscribed subscribing subscribes
tent:4.2 tents tented
thunder:4.2 thundering thunders thundered
vintage:4.- vintages
rookie:4.- rookies
babe:4.- babes
emphasize:4.2 emphasized emphasizes emphasizing
attendance:4.3 attendances
recipient:4.- recipients
depict:4.4 depicted depicting depicts
comply:4.4 complied complying complies
artwork:4.- artworks
keyboard:4.2 keyboards
delegate:4.3 delegates delegated delegating
pulse:4.3 pulses pulsing pulsed
sibling:4.- siblings
continent:4.1 continents
grammar:4.0 grammars
closure:4.3 closures
hybrid:4.3 hybrids
rental:4.3 rentals
password:4.2 passwords
ritual:4.3 rituals
lad:4.- lads
qualification:4.3 qualifications
fig:4.- figs
allegation:4.3 allegations
zoo:4.0 zoos
compliment:4.2 compliments complimented complimenting
pause:4.2 paused pauses pausing
determination:4.2 determinations
inter:4.- interred
graph:4.2 graphs graphing
accessible:4.2
conscious:4.2
consecutive:4.-
devoted:4.3
endless:4.2
garbage:4.0
heating:4.1
metropolitan:4.-
parliamentary:4.-
rs:4.-
sadly:4.1
significance:4.2
stressed:4.2
structural:4.4
tropical:4.2
unnecessary:4.1
closet:4.- closets closeted
reservation:4.2 reservations
donor:4.- donors
indicator:4.- indicators
motorcycle:4.2 motorcycles motorcycling
flavor:4.2 flavors
addiction:4.3 addictions
squeeze:4.3 squeezed squeezing squeezes
colonial:4.3 colonials
ski:4.1 skis
supplier:4.3 suppliers
glow:4.3 glowing glows glowed
tomato:4.0 tomatoes
shy:4.0 shied shying
banana:4.0 bananas
preliminary:4.3 preliminaries
parish:4.- parishes
wander:4.1 wandering wandered wanders
sock:4.1 socks socked
partial:4.2 partials
array:4.- arrays arrayed
embassy:4.3 embassies
hype:4.- hyped hyping hypes
mason:4.- masons
migration:4.3 migrations
bucket:4.0 buckets
clash:4.- clashes clashed clashing
probe:4.3 probes probing probed
par:4.- pars
diagnose:4.- diagnosed diagnosing
spike:4.- spikes spiked spiking
anonymous:4.3
artistic:4.2
aviation:4.-
beloved:4.2
compliance:4.4
contrary:4.2
diabetes:4.-
hiv:4.2
magnetic:4.4
mysterious:4.1
propaganda:4.-
reflection:4.2
simultaneously:4.2
surveillance:4.3
underlying:4.-
unfair:4.1
trader:4.3 traders
swift:4.3 swifts swifter
fork:4.1 forks forked forking
cam:4.- cams
orbit:4.2 orbits orbiting orbited
presidency:4.3 presidencies
scrap:4.- scrapped scraps scrapping
grandmother:4.0 grandmothers
skull:4.- skulls
needle:4.2 needles needling
acceptance:4.2 acceptances
elevate:4.4 elevated elevating elevates
toll:4.3 tolls tolling tolled
puppy:4.2 puppies
scar:4.3 scars scarred scarring
rev:4.- revs revving revved
deficit:4.3 deficits
carve:4.3 carved carving carvings carves
horizon:4.2 horizons
distinction:4.2 distinctions
invention:4.1 inventions
streak:4.- streaks streaked streaking
zombie:4.- zombies
subscription:4.- subscriptions
vampire:4.- vampires
foul:4.3 fouls fouled fouling
scatter:4.2 scattered scattering scatters
curriculum:4.2 curricula curriculums
historian:4.2 historians
lemon:4.1 lemons
swap:4.4 swapped swapping swaps
olive:4.3 olives
whisper:4.2 whispers whispered whispering
compile:4.3 compiled compiling compiles
specification:4.4 specifications
basket:4.1 baskets
accommodation:4.3 accommodations
dash:4.3 dashed dashing dashes
booth:4.3 booths
hub:4.- hubs
passport:4.2 passports
confess:4.3 confessed confesses confessing
annually:4.2
casino:4.-
indigenous:4.-
infinite:4.-
moreover:4.2
paradise:4.2
realistic:4.2
rocky:4.3
satisfaction:4.2
sometime:4.2
strictly:4.3
sunshine:4.0
thou:4.-
haven:4.2 havens
ink:4.2 inked inks inking
patriot:4.3 patriots
helmet:4.2 helmets
advisor:4.2 advisors
endorse:4.3 endorsed endorsing endorses
plead:4.3 pleaded pleading pleads pled pleadings
fare:4.1 fares fared faring
collector:4.3 collectors
paragraph:4.0 paragraphs
mock:4.3 mocking mocked mocks
trauma:4.4 traumas
leap:4.2 leaps leaping leapt leaped
accommodate:4.- accommodating accommodated accommodates
bundle:4.- bundles bundled bundling
vertical:4.4 verticals
jerk:4.- jerks jerking jerked
theft:4.2 thefts
trim:4.2 trimmed trimming trimmer trims trimmings trimmers
buffalo:5.- buffaloes
investigator:5.3 investigators
thief:5.1 thieves
bride:5.1 brides
boil:5.1 boiling boils
realm:5.- realms
taxpayer:5.- taxpayers
duration:5.4 durations
intensity:5.- intensities
declaration:5.2 declarations
widow:5.3 widows
interrupt:5.2 interrupted interrupting interrupts
creep:5.- creeping creeps crept
expire:5.4 expired expires expiring
sentiment:5.4 sentiments
instructor:5.2 instructors
showcase:5.3 showcasing showcased showcases
adjustment:5.3 adjustments
candle:5.2 candles
sneak:5.3 sneaking sneaks sneaked
harmony:5.1 harmonies
jungle:5.2 jungles
hail:5.3 hailed hailing hails
mild:5.2 milder mildest
breakdown:5.3 breakdowns
tide:5.2 tides
pastor:5.3 pastors
neglect:5.3 neglected neglecting neglects
canon:5.3 canons
ham:5.1 hams hamming
headache:5.0 headaches
bacon:5.2
cattle:5.2
convenient:5.1
elderly:5.1
embarrassing:5.1
mathematics:5.2
productivity:5.-
quietly:5.1
southeast:5.2
urgent:5.2
welsh:5.-
vitamin:5.3 vitamins
reside:5.- residing resides resided
motive:5.2 motives
persuade:5.2 persuaded persuading persuades
keen:5.3 keener keenest
fairy:5.0 fairies
trait:5.3 traits
observer:5.3 observers
demo:5.4 demos
accelerate:5.- accelerated accelerating accelerates
separation:5.2 separations
elaborate:5.4 elaborated elaborating elaborates
editorial:5.3 editorials
rhythm:5.1 rhythms
penny:5.2 pennies
retailer:5.3 retailers
merge:5.3 merged merging merges
remedy:5.2 remedies remedied
chancellor:5.3 chancellors
belly:5.1 bellies bellied
hazard:5.2 hazards
obsess:5.3 obsessed obsessing obsesses
performer:5.2 performers
annoy:5.1 annoyed annoys
forge:5.- forged forging forges
badge:5.3 badges badged
cardinal:5.- cardinals
withdrawal:5.3 withdrawals
characterize:5.2 characterized characterizes characterizing
basin:5.2 basins
correction:5.2 corrections
skirt:5.0 skirts skirting skirted
aboard:5.2
depressed:5.2
fifteen:5.0
immune:5.-
inflation:5.3
judicial:5.-
logical:5.1
meaningful:5.2
northwest:5.2
statistical:5.-
tattoo:5.3
teenage:5.1
onion:5.1 onions
kidney:5.- kidneys
savage:5.- savages savaged
monk:5.2 monks
bomber:5.3 bombers
tenant:5.- tenants tenanted
meme:5.- memes
pal:5.1 pals paled paling
workout:5.2 workouts
notify:5.- notified notifying notifies
parameter:5.5 parameters
interfere:5.3 interfering interfered interferes
cough:5.2 coughing coughs coughed
cult:5.- cults
ref:5.- refs
nominee:5.3 nominees
pipeline:5.- pipelines
tory:5.- tories
drift:5.- drifting drifted drifts
courtesy:5.3 courtesies
mere:5.2 merest
sergeant:5.- sergeants
bail:5.- bailed bailing bails
tempt:5.2 tempted tempting tempts
node:5.- nodes
halt:5.- halted halting halts
potter:5.- potters
offence:5.3 offences
vet:5.2 vets vetting vetted
roster:5.- rosters rostered
summon:5.- summoned summons summoning summonses
migrant:5.- migrants
gut:5.- gutted gutting
rotation:5.- rotations
invade:5.1 invaded invading invades
jaw:5.3 jaws jawed
ore:5.5 ores
gig:5.4 gigs
sleeve:5.2 sleeves
silk:5.2 silks
delta:5.- deltas
spit:5.- spitting spat spits spats
restoration:5.4 restorations
accordance:5.-
alike:5.2
applicable:5.-
availability:5.3
consciousness:5.3
corresponding:5.3
fascinating:5.1
flexible:5.3
goodness:5.2
guilt:5.2
homework:5.0
infected:5.3
lesser:5.-
mandatory:5.-
mud:5.2
precise:5.1
protective:5.2
reportedly:5.-
sexually:5.-
sterling:5.-
tumor:5.3 tumors
scroll:5.5 scrolling scrolls scrolled
bankruptcy:5.3 bankruptcies
spam:5.- spamming spammed spams
spice:5.2 spices spiced spicing
decorate:5.3 decorated decorating decorates
cruel:5.2 cruelest
descend:5.3 descended descending descends
layout:5.- layouts
butterfly:5.0 butterflies
sigh:5.2 sighs sighed sighing
grandma:5.0 grandmas
builder:5.2 builders
turtle:5.2 turtles
keeper:5.3 keepers
liar:5.2 liars
refresh:5.3 refreshing refreshed refreshes
guinea:5.- guineas
unfortunate:5.2 unfortunates
deer:5.3 deers
broker:5.- brokers brokered brokering
generic:5.- generics
vacuum:5.- vacuuming vacuums vacuumed
slim:5.1 slimming slimmer slimmed slims slimmest
mighty:5.3 mightiest mightier
mentor:5.3 mentoring mentors mentored
haul:5.- hauled hauling hauls
subscriber:5.- subscribers
handful:5.- handfuls
prosecution:5.- prosecutions
pale:5.2 paler pales
choke:5.2 choking choked chokes
stall:5.2 stalls stalled stalling
rainbow:5.3 rainbows
cannon:5.- cannons
bloom:5.1 blooming blooms bloomed
fossil:5.4 fossils
balloon:5.1 balloons ballooning ballooned
originate:5.3 originated originating originates
receipt:5.1 receipts
matrix:5.- matrices
adjacent:5.-
appreciation:5.2
athletic:5.2
electoral:5.-
eleven:5.0
excessive:5.3
jewelry:5.0
journalism:5.3
linear:5.4
occasional:5.2
towel:5.0 towels
collar:5.2 collars collared
cemetery:5.3 cemeteries
calculation:5.2 calculations
economist:5.3 economists
uncertainty:5.2 uncertainties
setup:5.- setups
overview:5.- overviews
texture:5.- textures textured texturing
injection:5.3 injections
cart:5.- carts carted carting
applicant:5.3 applicants
generator:5.- generators
prosecutor:5.- prosecutors
axis:5.3 axes
berry:5.3 berries
troll:5.- trolls trolling trolled
facial:5.4 facials
conquer:5.2 conquered conquering conquers
gem:5.4 gems
rotate:5.4 rotating rotated rotates
firearm:5.3 firearms
darling:5.3 darlings
tit:5.- tits
prophet:5.4 prophets
tendency:5.2 tendencies
molecule:5.2 molecules
dwell:5.- dwelling dwellings dwells dwelt dwelled
shareholder:5.- shareholders
surf:5.0 surfing surfed surfs
consultation:5.4 consultations
touchdown:5.- touchdowns
coke:5.0 coking cokes coked
preach:5.4 preaching preached preaches
cognitive:5.5
dental:5.3
diplomatic:5.-
eternal:5.2
happily:5.1
locally:5.-
minimal:5.-
molecular:5.-
noon:5.1
nowadays:5.1
openly:5.3
pathetic:5.-
selfish:5.2
thy:5.-
notification:5.- notifications
derby:5.- derbies
refund:5.2 refunds refunded refunding
prop:5.4 props propped propping
oven:5.1 ovens
placement:5.- placements
enroll:5.3 enrolled enrolling enrolls
monument:5.2 monuments
titan:5.- titans
obstacle:5.2 obstacles
bout:5.5 bouts
thesis:5.3 theses
jar:5.2 jars jarring jarred
mob:5.- mobs mobbed mobbing
vector:5.- vectors vectoring
manuscript:5.- manuscripts
strand:5.3 stranded strands stranding
module:5.- modules
rack:5.3 racks racking racked
revelation:5.3 revelations
reed:5.3 reeds
distress:5.- distressed distresses
inherit:5.3 inherited inheriting inherits
ideology:5.3 ideologies
tick:5.2 ticking ticks ticked
terminate:5.- terminated terminating terminates
prescribe:5.3 prescribed prescribing prescribes
clarify:5.3 clarified clarifying clarifies
wrist:5.2 wrists
ferry:5.2 ferries ferried ferrying
dissolve:5.2 dissolved dissolving dissolves
assert:5.3 asserted asserts asserting
prescription:5.2 prescriptions
adviser:5.2 advisers
printer:5.1 printers
wizard:5.2 wizards
ambulance:5.2 ambulances
amend:5.- amended amends amending
duo:5.- duos
marker:5.- markers
disk:5.2 disks
cylinder:5.- cylinders
gauge:5.- gauges gauging gauged
ancestor:5.1 ancestors
habitat:5.2 habitats
diameter:5.2 diameters
supervisor:5.3 supervisors
scam:5.- scams scammed scamming
gesture:5.2 gestures gesturing gestured
dairy:5.- dairies
commence:5.- commenced commencing commences
commodity:5.5 commodities
adaptation:5.- adaptations
brutal:5.-
citizenship:5.2
consensus:5.3
cycling:5.1
faithful:5.2
fatal:5.3
genuinely:5.3
hunger:5.2
innovative:5.3
laughter:5.2
monetary:5.-
nutrition:5.2
poorly:5.-
purely:5.-
seemingly:5.-
severely:5.2
southwest:5.2
technically:5.3
unlimited:5.3
casualty:5.- casualties
retrieve:5.3 retrieved retrieving retrieves
cottage:5.3 cottages
bicycle:5.0 bicycles bicycling
workplace:5.2 workplaces
nickname:5.2 nicknamed nicknames
advertisement:5.1 advertisements
businessman:5.1 businessmen
clause:5.3 clauses
brew:5.- brewing brewed brews
crawl:5.3 crawling crawled crawls
modification:5.3 modifications
ambition:5.1 ambitions
doom:5.3 doomed dooms
feather:5.1 feathers feathered feathering
civilization:5.2 civilizations
ankle:5.1 ankles
ant:5.2 ants
pee:5.3 peeing peed pees
hull:5.5 hulls hulled
fragment:5.2 fragments fragmented fragmenting
dislike:5.1 disliked dislikes disliking
steep:5.2 steeped steeper steepest steeping
confirmation:5.2 confirmations
ladder:5.2 ladders
dub:5.- dubbed dubs dubbing
pond:5.2 ponds
hobby:5.0 hobbies
massage:5.3 massages massaging massaged
grasp:5.3 grasping grasped grasps
suspicion:5.2 suspicions
lamb:5.2 lambs lambing
complexity:5.3 complexities
fracture:5.- fractures fractured fracturing
compact:5.- compacted compacts compacting
align:5.4 aligned aligning aligns
butler:5.- butlers
decoration:5.3 decorations
gram:5.1 grams
hormone:5.- hormones
sculpture:5.2 sculptures sculptured
tin:5.2 tins tinned
dodge:5.- dodging dodged dodges
miner:5.- miners
hostage:5.- hostages
subtle:5.3 subtler
anxious:5.1
cafe:5.0
delighted:5.2
euro:5.1
governance:5.-
importantly:5.1
indoor:5.1
influential:5.3
invisible:5.3
jeans:5.0
passionate:5.3
surprisingly:5.2
suspicious:5.3
thoroughly:5.3
wont:5.-
pillow:5.2 pillows
inhabitant:5.2 inhabitants
dolphin:5.2 dolphins
vibe:5.- vibes
convey:5.2 conveyed conveying conveys
spouse:5.- spouses
manipulate:5.3 manipulated manipulating manipulates
comedian:5.2 comedians
ditch:5.- ditched ditches ditching
lick:5.3 licking licked licks
dial:5.2 dialing dialed dials dialling dialled
stance:5.- stances
stoke:5.4 stokes stoked stoking
successor:5.- successors
penis:5.- penises
clan:5.4 clans
configuration:5.- configurations
plea:5.- pleas
painter:5.1 painters
notable:5.4 notables
tolerance:5.- tolerances
intimate:5.3 intimated intimates
provincial:5.5 provincials
subsidiary:5.- subsidiaries
grief:5.3 griefs
threshold:5.- thresholds
tile:5.2 tiles tiled tiling
dye:5.3 dyed dyes dyeing
sunset:5.2 sunsets
clown:5.1 clowns clowning
weave:5.3 woven weaving weaves wove weaved
shrink:5.3 shrinking shrunk shrinks shrank shrunken
mansion:5.3 mansions
testament:5.4 testaments
weaken:5.3 weakened weakening weakens
precede:5.3 preceding preceded precedes
nephew:5.2 nephews
expedition:5.3 expeditions
villain:5.- villains
vendor:5.- vendors
worm:5.3 worms wormed
outlook:5.3 outlooks
defect:5.- defects defected defecting
plague:5.3 plagued plagues plaguing
cord:5.- cords corded
clerk:5.1 clerks
orientation:5.- orientations
bastard:5.- bastards
ranch:5.- ranches ranching
merger:5.3 mergers
therapist:5.3 therapists
shallow:5.2 shallower shallows
outbreak:5.3 outbreaks
dictionary:5.0 dictionaries
beneficial:5.3
breeding:5.2
comparable:5.-
dynamics:5.-
exhausted:5.2
fabulous:5.3
frustrated:5.2
gambling:5.3
gently:5.3
glorious:5.2
historically:5.-
inevitable:5.2
micro:5.3
organised:5.1
overwhelming:5.2
permanently:5.2
separately:5.3
tragic:5.2
unbelievable:5.2
underneath:5.2
viral:5.-
blonde:5.1 blondes
portal:5.- portals
freshman:5.2 freshmen
graduation:5.2 graduations
hike:5.1 hikes hiked
timber:5.- timbers timbered
sunny:5.0 sunnier sunniest
boo:5.- booing booed boos
subway:5.0 subways
bark:5.2 barking barks barked
probability:5.2 probabilities
simulation:5.- simulations
quantum:5.- quanta
cloth:5.0 cloths
ruler:5.0 rulers
preview:5.- previews previewed previewing
comeback:5.- comebacks
champ:5.- champs
faction:5.4 factions
banker:5.3 bankers
lineup:5.- lineups
sympathy:5.2 sympathies
dope:5.- doping doped dopes
toast:5.1 toasted toasting toasts
fur:5.2 furs furred
stimulate:5.3 stimulating stimulated stimulates
disclosure:5.- disclosures
recycle:5.1 recycling recycled recycles
vein:5.2 veins veined
momentum:5.- momenta
thrive:5.- thriving thrives thrived
soda:5.1 sodas
roller:5.- rollers
curtain:5.2 curtains
whistle:5.2 whistles whistling whistled
automobile:5.- automobiles
idol:5.2 idols
deed:5.2 deeds
sprint:5.3 sprints sprinting sprinted
licence:5.1 licences licenced licencing
ego:5.4 egos
nationalist:5.2 nationalists
triumph:5.2 triumphs triumphed triumphing
sierra:5.- sierras
nude:5.- nudes
cocktail:5.3 cocktails
virtue:5.3 virtues
glance:5.2 glanced glances glancing
pencil:5.0 pencils penciled pencilled
trustee:5.- trustees
detection:5.- detections
altogether:5.2
animated:5.2
bio:5.3
burger:5.0
ethical:5.4
excellence:5.2
freely:5.2
hostile:5.4
miserable:5.2
nationwide:5.3
nicely:5.3
ninth:5.-
optical:5.-
petty:5.3
tremendous:5.2
semester:5.1 semesters
laundry:5.3 laundries
dispatch:5.- dispatched dispatches dispatching
cement:5.- cemented cementing cements
mislead:5.2 misleading misled misleads
delight:5.2 delights delighting
sailor:5.0 sailors
chant:5.- chanting chants chanted
caution:5.2 cautioned cautions cautioning
dividend:5.- dividends
nod:5.2 nodded nods nodding
diesel:5.- diesels
coupon:5.- coupons
slaughter:5.3 slaughtered slaughtering slaughters
complication:5.- complications
sequel:5.4 sequels
void:5.- voids voided voiding
vow:5.3 vows vowed vowing
intermediate:5.2 intermediates
airplane:5.0 airplanes
creepy:5.3 creepiest creepier
straw:5.2 straws
strap:5.4 strapped straps
disappointment:5.2 disappointments
instinct:5.3 instincts
adorable:5.2
allegedly:5.-
ashamed:5.2
expertise:5.-
fried:5.1
halfway:5.-
independently:5.3
intensive:5.2
interactive:5.3
martial:5.-
northeast:5.2
politically:5.3
presumably:5.3
rational:5.2
spectacular:5.2
technological:5.2
temporarily:5.3
traditionally:5.2
unhappy:5.1
yup:5.-
doctrine:5.- doctrines
mat:5.- mats matted matting
swell:5.2 swelling swells swelled
landlord:5.2 landlords
verdict:5.4 verdicts
feat:5.3 feats
illusion:5.- illusions
awaken:5.- awakening awakened awakens awakenings
chapel:5.- chapels
frost:5.2 frosting frosted frosts
refine:5.- refined refining refines
voltage:5.- voltages
goddess:5.2 goddesses
den:5.- dens denning
median:5.- medians
frog:5.0 frogs
pistol:5.- pistols
hatred:5.2 hatreds
recreation:5.3 recreations
rib:5.3 ribs ribbed ribbing
steak:5.1 steaks
curl:5.3 curling curls curled
tolerate:5.3 tolerated tolerating tolerates
aggregate:5.- aggregates aggregated aggregating
collision:5.- collisions
elevator:5.1 elevators
revive:5.3 revived reviving revives
offset:5.- offsets offsetting
disadvantage:5.1 disadvantaged disadvantages
projection:5.3 projections
consolidate:5.- consolidated consolidating consolidates
inclusion:5.4 inclusions
shortage:5.2 shortages
certification:5.3 certifications
marble:5.2 marbles marbled marbling
instruct:5.3 instructed instructing instructs
carol:5.- carols
bracket:5.3 brackets bracketed bracketing
finale:5.- finales
township:5.- townships
peanut:5.2 peanuts
thermal:5.- thermals
vault:5.- vaults vaulted vaulting
panther:5.- panthers
grove:5.- groves
fraction:5.4 fractions
wit:5.3 wits
convenience:5.1 conveniences
wade:5.- wading waded wades
adequate:5.3
brass:5.2
effectiveness:5.3
embarrassed:5.2
exceptional:5.3
frankly:5.3
ignorant:5.3
majesty:5.-
medieval:5.3
mobility:5.3
someday:5.1
sophisticated:5.3
static:5.-
supportive:5.2
surgical:5.-
warfare:5.-
frontier:5.3 frontiers
hart:5.- harts
chew:5.3 chewing chewed chews
flush:5.- flushing flushed flushes
offender:5.3 offenders
lawn:5.3 lawns
resignation:5.3 resignations
barn:5.3 barns
frustration:5.2 frustrations
stitch:5.3 stitches stitched stitching
essence:5.2 essences
width:5.3 widths
dinosaur:5.1 dinosaurs
specimen:5.4 specimens
repeal:5.- repealed repealing repeals
orchestra:5.2 orchestras
erect:5.3 erected erecting
clutch:5.4 clutching clutches clutched
watt:5.- watts
accusation:5.3 accusations
empower:5.- empowered empowering empowers
variant:5.- variants
suppress:5.3 suppressed suppressing suppresses
wax:5.2 waxed waxing waxes
tribal:5.- tribals
authentic:5.-
backwards:5.3
divorced:5.2
emotionally:5.2
ignorance:5.3
likewise:5.3
magnificent:5.2
mathematical:5.3
meantime:5.-
nonetheless:5.2
shanghai:5.-
spite:5.3
thanksgiving:5.-
thee:5.-
heir:5.- heirs
confession:5.3 confessions
diminish:5.5 diminished diminishing diminishes
massacre:5.3 massacred massacres massacring
referee:5.2 referees refereeing refereed
pharmaceutical:5.- pharmaceuticals
prey:5.- preying preyed preys
robbery:5.1 robberies
missionary:5.- missionaries
outrage:5.3 outraged outrages
intrigue:5.- intriguing intrigued intrigues
harbour:5.2 harbours harbouring harboured
prevail:5.3 prevailing prevailed prevails
bachelor:5.- bachelors
boast:5.2 boasts boasting boasted
remainder:5.2 remainders
peel:5.3 peeled peeling peels
atom:5.1 atoms
rebound:5.5 rebounds rebounding rebounded
bash:5.- bashing bashed bashes
junk:5.1 junks
cub:5.- cubs
fixture:5.4 fixtures
sore:5.2 sores
fusion:5.4 fusions
metric:5.3 metrics
stunt:5.- stunts stunted stunting
temper:5.2 tempered tempers tempering
feast:5.2 feasts feasting feasted
peninsula:5.4 peninsulas
sixty:5.0 sixties
interval:5.2 intervals
objection:5.2 objections
herald:5.5 heralded heralds heralding
enzyme:5.- enzymes
oversee:5.4 overseeing oversees oversaw overseen
advertise:5.2 advertised advertises
regiment:5.- regiments regimented
wagon:5.2 wagons
coup:5.- coups
raven:5.- ravens
betray:5.3 betrayed betraying betrays
brace:5.- braces bracing braced
mold:5.3 molded molding molds moldings
trek:5.3 trekking treks trekked
compensate:5.3 compensated compensating compensates
vent:5.- vents venting vented
landmark:5.- landmarks
penguin:5.3 penguins
speculation:5.4 speculations
arctic:5.3
cannabis:5.-
dimensional:5.-
eager:5.2
modest:5.3
navigation:5.3
passive:5.2
pork:5.2
profitable:5.3
reasonably:5.3
thereby:5.4
trunk:5.3
sphere:5.2 spheres
dense:5.3 denser densest
terrace:5.3 terraces terraced terracing
sting:5.- stung stings stinging
limb:5.3 limbs limbed
telegraph:5.- telegraphed telegraphs
superman:5.- supermen
chronicle:5.- chronicles chronicled chronicling
conceive:5.3 conceived conceiving conceives
traveler:5.1 travelers
receptor:5.- receptors
counterpart:5.- counterparts
hatch:5.2 hatched hatching hatches
predator:5.- predators
strive:5.3 striving strives strove strived striven
denial:5.- denials
lottery:5.2 lotteries
dignity:5.3 dignities
enthusiasm:5.2 enthusiasms
vanish:5.3 vanished vanishing vanishes
disposal:5.3 disposals
cathedral:5.3 cathedrals
liquor:5.- liquors
electron:5.2 electrons
admiral:5.- admirals
practitioner:5.5 practitioners
striker:5.- strikers
isle:5.2 isles
raider:5.- raiders
referendum:5.- referendums referenda
mint:5.3 mints minted minting
lynch:5.- lynching lynched
accomplishment:5.- accomplishments
magnitude:5.- magnitudes
stumble:5.2 stumbled stumbling stumbles
boob:5.- boobs
predecessor:5.4 predecessors
accordingly:5.3
aesthetic:5.4
bizarre:5.3
continental:5.-
deliberately:5.3
disappointing:5.1
diving:5.2
flexibility:5.3
fridge:5.1
heck:5.-
isolation:5.2
machinery:5.-
mercury:5.-
namely:5.-
nerves:5.3
pending:5.-
platinum:5.-
premises:5.4
utterly:5.3
chin:5.1 chins
neighbourhood:5.2 neighbourhoods
exile:5.3 exiled exiles
accumulate:5.3 accumulated accumulating accumulates
relay:5.3 relays relayed relaying
digit:5.- digits
textbook:5.1 textbooks
cab:5.1 cabs
crane:5.- cranes
flour:5.1 flours floured
reservoir:5.- reservoirs
fist:5.- fists
foreigner:5.0 foreigners
necessity:5.3 necessities
porter:5.- porters
upside:5.- upsides
knot:5.3 knots knotted knotting
purse:5.2 purses pursed pursing
inmate:5.- inmates
grape:5.0 grapes
patron:5.3 patrons
triangle:5.3 triangles
herb:5.3 herbs
composite:5.- composites compositing
cooperate:5.3 cooperating cooperated cooperates
citation:5.4 citations
gum:5.3 gums
wheat:5.3 wheats
proclaim:5.2 proclaimed proclaiming proclaims
lily:5.0 lilies
stalk:5.- stalking stalked stalks
trademark:5.- trademarks trademarked
clearance:5.- clearances
messenger:5.3 messengers
quarterback:5.- quarterbacks
spine:5.- spines
lace:5.- laced laces lacing
corridor:5.3 corridors
hollow:5.3 hollowed hollows hollowing
kitty:5.- kitties
mosque:5.1 mosques
conceal:5.3 concealed concealing conceals
antique:5.2 antiques
pathway:5.- pathways
disguise:5.3 disguised disguises disguising
intake:5.- intakes
leverage:5.- leveraged leveraging leverages
reckon:5.3 reckoning reckoned reckons
vinyl:5.- vinyls
ruby:5.- rubies
discourage:5.2 discouraged discouraging discourages
tease:5.2 teasing teased teases
canyon:5.- canyons
unveil:5.- unveiled unveiling unveils
splash:5.1 splashing splashed splashes
dale:5.- dales
uncover:5.2 uncovered uncovering uncovers
aluminum:5.3
creativity:5.1
delicate:5.2
formally:5.2
harassment:5.4
notably:5.-
precision:5.4
preservation:5.2
privately:5.3
relaxed:5.1
salmon:5.2
secretly:5.2
sheer:5.2
specially:5.2
stark:5.-
theoretical:5.-
transparent:5.3
voluntary:5.4
organism:5.2 organisms
catalogue:5.3 catalogues catalogued cataloguing
clone:5.1 clones cloning cloned
unify:5.2 unified unifying unifies
educator:5.3 educators
minus:5.2 minuses
sew:5.1 sewing sewn sewed sews
pity:5.1 pitied pitying
shaft:5.- shafts shafted
regain:5.2 regained regaining regains
overlap:5.3 overlapping overlaps overlapped
roar:5.3 roaring roared roars
neat:5.3 neater neatest
audition:5.3 auditions auditioning auditioned
paste:5.- pasted pasting pastes
operative:5.- operatives
shipment:5.- shipments
allocate:5.- allocated allocating allocates
vegan:5.- vegans
skinny:5.- skinnier
catalog:5.3 catalogs cataloging cataloged
asylum:5.- asylums
locker:5.- lockers
fountain:5.2 fountains
vest:5.- vested vests vesting
reactor:5.- reactors
levy:5.- levied levies levying
directory:5.- directories
inequality:5.- inequalities
slay:5.- slain slew slaying slays
spear:5.- spears speared spearing
dame:5.- dames
thigh:5.3 thighs
minimize:5.2 minimizing minimized minimizes
sailing:5.1 sailings
coincidence:5.3 coincidences
sticker:5.2 stickers
circus:5.2 circuses
acute:5.3
capitol:5.-
civic:5.-
considerably:5.3
crude:5.4
distinctive:5.-
firmly:5.2
indirect:5.2
institutional:5.-
interim:5.-
java:5.-
kindly:5.1
kindness:5.2
protesters:5.-
publicity:5.3
recruitment:5.-
silicon:5.-
survivor:5.2
murderer:5.2 murderers
token:5.- tokens
undermine:5.- undermined undermining undermines
provoke:5.4 provoked provoking provokes
attachment:5.2 attachments
gallon:5.2 gallons
owl:5.3 owls
similarity:5.2 similarities
junction:5.- junctions
prosecute:5.3 prosecuted prosecuting prosecutes
tense:5.2 tenses tensed tensing
spoon:5.1 spoons spooning spooned
canvas:5.- canvases
shatter:5.3 shattered shattering shatters
tomb:5.3 tombs
ramp:5.3 ramps ramping ramped
batch:5.1 batches batching
psychologist:5.1 psychologists
geography:5.2 geographies
oath:5.3 oaths
interference:5.- interferences
scent:5.3 scented scents
correspondent:5.3 correspondents
contributor:5.- contributors
tow:5.- towed towing tows
merchandise:5.3 merchandising
statute:5.- statutes
shepherd:5.- shepherds shepherding shepherded
depot:5.- depots
composer:5.1 composers
enact:5.- enacted enacting enacts
curiosity:5.2 curiosities
brigade:5.- brigades
sensation:5.2 sensations
sober:5.- sobering sobered sobers
meditation:5.2 meditations
freight:5.- freighted
superintendent:5.3 superintendents
elbow:5.2 elbows elbowed elbowing
automate:5.5 automated automating automates
attain:5.2 attained attaining attains
esteem:5.- esteemed
pier:5.- piers
startup:5.- startups
crow:5.2 crows crowing crowed
oval:5.3 ovals
tricky:5.3 trickier trickiest
spa:5.3 spas
commentator:5.- commentators
cosmetic:5.- cosmetics
hacker:5.- hackers
inject:5.2 injected injecting injects
lounge:5.- lounging lounges
specialty:5.3 specialties
embed:5.5 embedded embedding embeds
queue:5.2 queues queuing queued queueing
ounce:5.3 ounces
accurately:5.2
consistency:5.-
deaf:5.2
evident:5.2
honesty:5.2
inappropriate:5.-
instrumental:5.-
interstate:5.-
mediterranean:5.2
perfection:5.-
quarterly:5.-
rehabilitation:5.-
resistant:5.-
uncertain:5.1
whatsoever:5.-
wicked:5.4
altitude:5.3 altitudes
reconstruction:5.- reconstructions
sensitivity:5.- sensitivities
surge:5.3 surges surging surged
dull:5.2 dulled duller dullest dulls dulling
marshal:5.- marshals marshalling marshalled marshaling
curry:5.1 curries curried
elevation:6.4 elevations
obscure:6.4 obscured obscuring obscures
guild:6.- guilds
diagram:6.2 diagrams
slate:6.- slated slates
memoir:6.- memoirs
hay:6.3 hays
explorer:6.3 explorers
dome:6.- domes domed
mushroom:6.1 mushrooms mushrooming mushroomed
runway:6.2 runways
alcoholic:6.2 alcoholics
cube:6.3 cubes cubed
voyage:6.2 voyages voyaging
simplify:6.2 simplified simplifying simplifies
headphone:6.1 headphones
confine:6.3 confined confines confining
sexuality:6.- sexualities
shove:6.- shoved shoving shoves
faint:6.2 fainted fainting faintest faints fainter
absent:6.2
acoustic:6.4
atomic:6.2
cocaine:6.-
crowded:6.1
desperately:6.3
financially:6.3
furious:6.3
hydrogen:6.-
intact:6.-
irrelevant:6.-
sanders:6.-
seasonal:6.3
sensible:6.3
writings:6.-
delegation:6.- delegations
integral:6.4 integrals
deployment:6.- deployments
renewable:6.- renewables
glue:6.- glued gluing glues
wholesale:6.- wholesaling
rim:6.3 rims rimmed rimming
municipality:6.- municipalities
tailor:6.4 tailored tailoring tailors
drake:6.- drakes
fringe:6.- fringes fringed fringing
affection:6.2 affections
whore:6.- whores
bra:6.1 bras
highland:6.- highlands
binary:6.- binaries
sovereign:6.- sovereigns
stud:6.- studs studded
conscience:6.3 consciences
biography:6.2 biographies
portable:6.4 portables
tuition:6.3 tuitions
intersection:6.3 intersections
homeland:6.- homelands
concede:6.3 conceded conceding concedes
succession:6.4 successions
postpone:6.3 postponed postponing postpones
intervene:6.- intervened intervening intervenes
detention:6.- detentions
revision:6.2 revisions
lame:6.3 lamest lamer lames
carriage:6.2 carriages
philosopher:6.2 philosophers
waist:6.3 waists
melody:6.3 melodies
seizure:6.- seizures
utter:6.3 uttered uttering utters
rebellion:6.- rebellions
risky:6.3 riskier riskiest
reunion:6.1 reunions
envelope:6.1 envelopes
overwhelm:6.2 overwhelmed overwhelms
allowance:6.2 allowances
critique:6.- critiques critiquing critiqued
billboard:6.- billboards
scripture:6.- scriptures
tenure:6.- tenured tenures
cue:6.- cues cued cueing
inspect:6.3 inspected inspecting inspects
obey:6.3 obeying obeyed obeys
battlefield:6.3 battlefields
uphold:6.- upheld upholding upholds
ecosystem:6.2 ecosystems
ballet:6.3 ballets
spiral:6.2 spirals spiraling spiralling spiraled spiralled
amber:6.-
armor:6.-
autism:6.-
capitalism:6.-
compatible:6.3
continuously:6.2
fortunate:6.2
fortunately:6.1
frustrating:6.-
geographic:6.3
handy:6.2
harmful:6.1
inclusive:6.4
madness:6.3
memorable:6.2
ph:6.3
poker:6.-
randomly:6.-
sally:6.-
tactical:6.5
thereafter:6.3
thorough:6.2
dentist:6.1 dentists
circular:6.2 circulars
dedication:6.3 dedications
decay:6.3 decaying decayed decays
browser:6.3 browsers
swamp:6.- swamps swamped
presume:6.- presumed presuming presumes
falcon:6.- falcons
sanctuary:6.- sanctuaries
submarine:6.2 submarines
synthetic:6.4 synthetics
enlist:6.- enlisted enlisting enlists
blaze:6.3 blazing blazed blazes
circulation:6.4 circulations
fierce:6.3 fiercest fiercer
believer:6.- believers
knit:6.2 knitting knitted knits
lance:6.3 lances lancing
vine:6.- vines vining
replay:6.- replays replayed replaying
bunny:6.- bunnies
cone:6.3 cones
packet:6.3 packets
plasma:6.- plasmas
erase:6.- erased erasing erases
dictate:6.- dictated dictates dictating
tutorial:6.- tutorials
groom:6.2 grooming groomed grooms
militia:6.- militias
constituent:6.- constituents
shuttle:6.- shuttles shuttling shuttled
goose:6.4 geese
toddler:6.- toddlers
boycott:6.- boycotting boycotted boycotts
legion:6.5 legions
bait:6.- baiting baited baits
velocity:6.- velocities
subsidy:6.5 subsidies
irritate:6.2 irritating irritated irritates
disrupt:6.3 disrupted disrupting disrupts
architectural:6.-
artillery:6.-
countless:6.2
deceased:6.-
explicit:6.-
explicitly:6.-
flu:6.2
infantry:6.-
lightly:6.2
maritime:6.-
polar:6.-
renowned:6.-
socially:6.2
substantially:6.4
superb:6.3
supposedly:6.2
underwear:6.3
unto:6.3
viable:6.-
grill:6.2 grilling grills
dwarf:6.3 dwarfs dwarves dwarfed dwarfing
prototype:6.- prototypes prototyping
bead:6.- beads beaded beading
juvenile:6.4 juveniles
circulate:6.4 circulating circulated circulates
tee:6.- tees teed teeing
poke:6.- poking poked pokes
baron:6.- barons
coordinator:6.- coordinators
dodger:6.- dodgers
swan:6.3 swans
nap:6.2 naps napping napped
royalty:6.3 royalties
trio:6.3 trios
umbrella:6.0 umbrellas
reef:6.2 reefs
peach:6.3 peaches
seminar:6.3 seminars
charger:6.- chargers
lender:6.- lenders
staple:6.4 staples stapled stapling
decree:6.- decreed decrees
burial:6.3 burials
manifest:6.- manifested manifests manifesting
anthem:6.- anthems
homer:6.- homers
maid:6.- maids
zip:6.3 zips zipped zipping
terrain:6.4 terrains
overhead:6.- overheads
pardon:6.0 pardoned pardons pardoning
hypothesis:6.5 hypotheses
stripe:6.2 stripes
surpass:6.- surpassed surpassing surpasses
elimination:6.- eliminations
policeman:6.1 policemen
stereotype:6.3 stereotypes stereotyping stereotyped
revival:6.3 revivals
prolong:6.5 prolonged prolonging prolongs
blink:6.3 blinking blinked blinks
prejudice:6.2 prejudices prejudiced
mourn:6.2 mourning mourned mourns
flirt:6.- flirting flirted flirts
moron:6.- morons
costly:6.3 costliest costlier
pharmacy:6.2 pharmacies
pitcher:6.- pitchers
reunite:6.- reunited reuniting reunites
drought:6.3 droughts
newton:6.- newtons
header:6.- headers
absurd:6.3
ambitious:6.2
amid:6.4
chi:6.-
compassion:6.3
documentation:6.-
dramatically:6.3
elegant:6.3
internationally:6.2
mainland:6.-
philosophical:6.3
relieved:6.3
rhetoric:6.5
salvation:6.4
secular:6.5
sixteen:6.0
wilderness:6.3
roommate:6.3 roommates
corpse:6.5 corpses
tuck:6.- tucked tucking tucks
siege:6.- sieges
accord:6.- accords accorded
beverage:6.- beverages
treasurer:6.- treasurers
workforce:6.- workforces
evacuate:6.3 evacuated evacuating evacuates
tornado:6.2 tornadoes tornados
distraction:6.3 distractions
cultivate:6.2 cultivated cultivating cultivates
derivative:6.- derivatives
mutation:6.- mutations
herd:6.2 herds herding herded
marsh:6.- marshes
puppet:6.- puppets
expenditure:6.- expenditures
scrub:6.- scrubs scrubbing scrubbed
stiff:6.3 stiffer stiffed
zoom:6.3 zooming zoomed zooms
detain:6.- detained detaining detains
dessert:6.1 desserts
gel:6.- gels jell gelling gelled gell
spotlight:6.- spotlights spotlighted spotlighting
tribunal:6.- tribunals
mortal:6.3 mortals
descent:6.4 descents
hut:6.2 huts
enrollment:6.- enrollments
refuge:6.3 refuges
thrust:6.- thrusting thrusts
antenna:6.- antennas antennae
reproduce:6.2 reproduced reproducing reproduces
conjunction:6.3 conjunctions
nursery:6.3 nurseries
rogue:6.- rogues
superstar:6.1 superstars
conductor:6.3 conductors
skeleton:6.2 skeletons
ginger:6.2 gingers
ribbon:6.0 ribbons
claw:6.- claws clawed clawing
complement:6.2 complemented complements complementing
peasant:6.4 peasants
pave:6.3 paved paving paves
technician:6.- technicians
vomit:6.3 vomiting vomited vomits
collaborate:6.4 collaborating collaborated collaborates
strawberry:6.2 strawberries
bum:6.3 bums bummed bumming
anal:6.-
anatomy:6.-
chess:6.1
consequently:6.2
incorrect:6.2
medicare:6.-
optimal:6.-
overtime:6.3
postal:6.3
profound:6.4
robust:6.4
supervision:6.3
thrilled:6.3
unconscious:6.3
textile:6.- textiles
accountant:6.2 accountants
cyclist:6.3 cyclists
flyer:6.- flyers
flank:6.- flanked flanks flanking
jewel:6.2 jewels
remake:6.- remade remakes remaking
fuse:6.4 fused fuses fusing
fatigue:6.4 fatigued fatigues fatiguing
drawer:6.1 drawers
supermarket:6.0 supermarkets
antibiotic:6.- antibiotics
coil:6.- coils coiled coiling
membrane:6.- membranes
tilt:6.- tilted tilting tilts
hedge:6.3 hedges hedging hedged
obsession:6.3 obsessions
blunt:6.- blunted blunts
fellowship:6.- fellowships
pickup:6.- pickups
addict:6.3 addicts addicting
abolish:6.3 abolished abolishing abolishes
intimidate:6.- intimidating intimidated intimidates
pinch:6.- pinched pinching pinches
transplant:6.- transplants transplanted transplanting
adore:6.3 adored adores adoring
implant:6.- implants implanted implanting
supervise:6.3 supervised supervising supervises
rover:6.- rovers
gossip:6.2 gossiping gossips
alley:6.- alleys
abide:6.- abiding abode abides abided
aerial:6.- aerials
assurance:6.3 assurances
pasta:6.1 pastas
sour:6.2 soured sours souring
chorus:6.- choruses
pillar:6.- pillars
eclipse:6.- eclipsed eclipses eclipsing
ninja:6.- ninjas
judgement:6.2 judgements
rejection:6.3 rejections
opener:6.- openers
congregation:6.- congregations
magistrate:6.- magistrates
glimpse:6.2 glimpses glimpsed
automotive:6.-
desktop:6.3
inability:6.-
incoming:6.-
litigation:6.-
norm:6.-
orthodox:6.-
prone:6.5
readily:6.3
sonic:6.-
soundtrack:6.3
thankful:6.2
unclear:6.2
exterior:6.4 exteriors
choir:6.2 choirs
crook:6.- crooked crooks
necklace:6.2 necklaces
retard:6.3 retarded retards
exotic:6.3 exotics
immunity:6.- immunities
fog:6.1 fogged fogs fogging
woo:6.4 wooing wooed woos
progression:6.- progressions
fury:6.- furies
salon:6.3 salons
undergraduate:6.3 undergraduates
counselor:6.- counselors
theology:6.- theologies
nova:6.- novas
listener:6.3 listeners
carrot:6.1 carrots
plaza:6.- plazas
underestimate:6.3 underestimated underestimating underestimates
borough:6.- boroughs
papa:6.- papas
archer:6.- archers
pony:6.- ponies
rot:6.- rotting rotted rots
insure:6.- insured insuring insures
cooperative:6.3 cooperatives
coral:6.3 corals
yacht:6.3 yachts
proposition:6.5 propositions propositioned
intercept:6.- intercepted intercepts intercepting
coconut:6.3 coconuts
diagnostic:6.- diagnostics
displace:6.3 displaced displacing displaces
crab:6.3 crabs crabbing
nutrient:6.2 nutrients
wicket:6.- wickets
harass:6.4 harassed harassing harasses
practise:6.0 practising practised practises
genocide:6.- genocides
mug:6.1 mugs mugged mugging
dynasty:6.2 dynasties
pixel:6.- pixels
hometown:6.0 hometowns
relieve:6.3 relieving relieves
beautifully:6.2
biblical:6.-
competent:6.3
countryside:6.1
debris:6.2
demographic:6.4
garlic:6.1
gratitude:6.2
heroin:6.-
leisure:6.1
luckily:6.1
pi:6.3
polite:6.1
randy:6.-
reliability:6.-
underwater:6.1
fond:6.2 fondest fonder
pumpkin:6.3 pumpkins
sausage:6.1 sausages
buffer:6.4 buffers buffering buffered
orphan:6.1 orphans orphaned
stern:6.3 sterner sterns
nonprofit:6.- nonprofits
diplomat:6.3 diplomats
dread:6.3 dreaded dreading dreads
humanitarian:6.- humanitarians
hesitate:6.2 hesitated hesitating hesitates
optic:6.- optics
disgust:6.- disgusted disgusts
grandparent:6.0 grandparents
lag:6.- lagging lags lagged
tub:6.3 tubs
trench:6.- trenches
allergy:6.- allergies
ammunition:6.- ammunitions
exaggerate:6.3 exaggerated exaggerating exaggerates
flare:6.- flares flared flaring
butcher:6.2 butchers butchered butchering
breeze:6.1 breezes breezed
contemplate:6.- contemplating contemplated contemplates
constraint:6.4 constraints
notch:6.- notched notches notching
moss:6.2 mosses
capitalist:6.- capitalists
excel:6.3 excelled excels excelling
flourish:6.4 flourished flourishing flourishes
browse:6.3 browsing browsed
niche:6.4 niches
masterpiece:6.3 masterpieces
tutor:6.3 tutoring tutors tutored
dispose:6.- disposed disposing disposes
concession:6.3 concessions
penetrate:6.3 penetrating penetrated penetrates
griffin:6.- griffins
monopoly:6.- monopolies
quiz:6.1 quizzes quizzing quizzed
kilometer:6.1 kilometers
bruise:6.3 bruises bruised bruising
appetite:6.2 appetites
councillor:6.- councillors
sip:6.- sipping sips sipped
accountability:6.5
amazed:6.2
charitable:6.-
continually:6.2
enjoyable:6.2
feminine:6.-
liberation:6.2
likelihood:6.4
lone:6.-
offshore:6.3
optional:6.3
prosperity:6.2
recreational:6.-
suburban:6.4
terribly:6.2
territorial:6.-
thriller:6.2
verbal:6.3
wool:6.1
plantation:6.- plantations
aggression:6.- aggressions
persist:6.3 persisted persists persisting
bulb:6.1 bulbs
lure:6.- lured lures luring
smack:6.- smacked smacks smacking
bypass:6.4 bypassing bypassed bypasses
mommy:6.0 mommies
mistress:6.- mistresses
skate:6.1 skates skated
volcano:6.2 volcanoes volcanos
misery:6.2 miseries
wheelchair:6.1 wheelchairs
caption:6.3 captions captioned captioning
liner:6.3 liners
locality:6.- localities
tractor:6.- tractors
boxer:6.3 boxers
transparency:6.- transparencies
safeguard:6.2 safeguards safeguarding safeguarded
regulator:6.- regulators
farewell:6.2 farewells
font:6.- fonts
geometry:6.- geometries
messy:6.2 messier
surplus:6.- surpluses
rumour:6.1 rumours rumoured
drip:6.- dripping drips dripped drippings
harden:6.- hardened hardening hardens
query:6.3 queries queried querying
renovation:6.- renovations
verb:6.1 verbs
organizer:6.3 organizers
turnover:6.- turnovers
insider:6.- insiders
rhyme:6.3 rhymes rhyming rhymed
methodology:6.5 methodologies
eyebrow:6.3 eyebrows
meadow:6.- meadows
lid:6.3 lids lidded
pod:6.- pods
lime:6.- limes
blossom:6.3 blossoms blossomed blossoming
accountable:6.-
advocacy:6.-
aftermath:6.-
arguably:6.-
champagne:6.1
chrome:6.-
clarity:6.-
confidential:6.-
coordination:6.-
discretion:6.-
horizontal:6.-
hospitality:6.3
individually:6.-
inevitably:6.-
literacy:6.-
moisture:6.2
mortality:6.-
persistent:6.3
petroleum:6.-
terrific:6.2
trinity:6.-
unemployed:6.2
battalion:6.- battalions
pea:6.1 peas
aye:6.- ayes
groove:6.- grooves grooved grooving
presenter:6.3 presenters
fetch:6.2 fetched fetching fetches
inflict:6.- inflicted inflicting inflicts
compilation:6.- compilations
stun:6.2 stunned stuns
aspire:6.3 aspiring aspired aspires
seventy:6.0 seventies
sweater:6.1 sweaters
snatch:6.- snatched snatching snatches
breakthrough:6.2 breakthroughs
pedestrian:6.3 pedestrians
traveller:6.1 travellers
intern:6.- interns interned interning
forehead:6.2 foreheads
glen:6.- glens
weld:6.- welding welded welds
oblige:6.4 obliged obliging obliges
exempt:6.- exempted exempts exempting
violet:6.4 violets
reset:6.- resetting resets
packer:6.- packers
reopen:6.- reopened reopening reopens
curb:6.- curbing curbs curbed
niece:6.2 nieces
blur:6.3 blurred blurring blurs
clap:6.3 clapping clapped claps
deprive:6.2 deprived depriving deprives
mute:6.- muted muting mutes
revolve:6.3 revolving revolves revolved
genus:6.- genera
artifact:6.5 artifacts
comrade:6.- comrades
unfold:6.2 unfolding unfolded unfolds
saga:6.- sagas
spectator:6.2 spectators
cleanse:6.- cleansing cleansed cleanses
criticise:6.1 criticised criticising criticises
militant:6.- militants
restrain:6.- restraining restrained restrains
rivalry:6.- rivalries
colt:6.- colts
undo:6.2 undone undoing undid undoes
advancement:6.3 advancements
abbey:6.- abbeys
backyard:6.3 backyards
flavour:6.2 flavours
magnet:6.- magnets
adverse:6.3
alumni:6.-
awhile:6.-
cellular:6.-
cod:6.2
counseling:6.2
destructive:6.2
foolish:6.2
holocaust:6.3
imprisonment:6.3
liable:6.-
midst:6.3
positively:6.2
rex:6.-
sharply:6.3
sincerely:6.-
solidarity:6.-
supernatural:6.3
thirteen:6.0
pyramid:6.- pyramids
temp:6.- temps
manipulation:6.4 manipulations
partisan:6.3 partisans
holly:6.- hollies
reel:6.- reels reeling reeled
shiny:6.2 shinier
slash:6.3 slashed slashing slashes
envy:6.1 envied envies envying
correspond:6.3 corresponds corresponded
spawn:6.- spawned spawning spawns
grandson:6.1 grandsons
amp:6.- amps
footballer:6.1 footballers
foam:6.- foaming foams foamed
gaze:6.3 gazing gazed gazes
loot:6.- looting looted loots
condom:6.- condoms
discourse:6.4 discourses
tighten:6.2 tightening tightened tightens
revolt:6.- revolting revolts revolted
expel:6.- expelled expelling expels
maple:6.2 maples
firework:6.2 fireworks
rant:6.- ranting rants ranted
injustice:6.4 injustices
differentiate:6.- differentiated differentiating differentiates
maturity:6.- maturities
traitor:6.3 traitors
handbook:6.- handbooks
embark:6.4 embarked embarking embarks
noodle:6.- noodles
scoop:6.- scooped scoops scooping
porch:6.3 porches
chord:6.- chords
analyse:6.2 analysed analysing
coincide:6.3 coincided coincides coinciding
stray:6.4 strayed strays straying
lump:6.- lumps lumped lumping
carpenter:6.4 carpenters
millionaire:6.3 millionaires
homicide:6.- homicides
navigate:6.3 navigating navigated navigates
radius:6.- radii
sage:6.3 sages
credibility:6.4
critically:6.3
fourteen:6.0
immense:6.4
manila:6.-
mankind:6.2
pointless:6.3
proximity:6.3
sadness:6.2
selective:6.-
socialism:6.-
stressful:6.2
undoubtedly:6.3
yearly:6.-
taco:6.- tacos
assassination:6.- assassinations
guru:6.- gurus
recession:6.3 recessions
transcript:6.3 transcripts
turbine:6.- turbines
lively:6.1 livelier liveliest
carnival:6.3 carnivals
shotgun:6.- shotguns
fisherman:6.1 fishermen
vacancy:6.2 vacancies
contend:6.- contends contended contending
telescope:6.3 telescopes telescoping
foil:6.- foiled foils foiling
ensue:6.- ensuing ensued ensues
encompass:6.5 encompasses encompassing encompassed
justification:6.- justifications
vague:6.2 vaguest
detach:6.3 detached detaching detaches
grandchild:6.1 grandchildren
sway:6.- swayed swaying sways
kilometre:6.1 kilometres
irony:6.4 ironies
renewal:6.- renewals
fin:6.- fins finned
flock:6.2 flocks flocked flocking
grenade:6.- grenades
parody:6.- parodies parodied parodying
aide:6.- aides
prostitute:6.- prostitutes prostituted
widen:6.3 widening widened widens
nun:6.- nuns
cripple:6.3 crippled crippling cripples
imprison:6.3 imprisoned imprisoning imprisons
escalate:6.- escalated escalating escalates
lash:6.- lashes lashing lashed lashings
litter:6.3 littered littering litters
abundance:6.2 abundances
maiden:6.- maidens
tasty:6.2 tastier tastiest
endorsement:6.4 endorsements
gateway:6.3 gateways
warp:6.- warped warping warps
rag:6.3 rags ragged ragging
vagina:6.- vaginas
memo:6.- memos
cane:6.3 canes caning caned
illuminate:6.2 illuminated illuminating illuminates
abusive:6.-
extensively:6.2
forgiveness:6.-
heather:6.-
hiking:6.1
illegally:6.2
inclined:6.-
informal:6.3
optimistic:6.3
parenting:6.-
problematic:6.-
promotional:6.-
prospective:6.4
psychiatric:6.4
renaissance:6.-
rubbish:6.2
seventeen:6.0
sodium:6.-
systematic:6.2
unacceptable:6.3
unaware:6.3
uncommon:6.3
unstable:6.-
upstairs:6.1
wee:6.-
coffin:6.2 coffins
correspondence:6.3 correspondences
playground:6.1 playgrounds
gown:6.2 gowns
flex:6.- flexing flexed flexes
slogan:6.2 slogans
chunk:6.3 chunks
contestant:6.- contestants
plunge:6.4 plunged plunging plunges
trilogy:6.- trilogies
scramble:6.3 scrambled scrambling scrambles
yahoo:6.- yahoos
restart:6.- restarted restarting restarts
incumbent:6.5 incumbents
appliance:6.4 appliances
boiler:6.- boilers
simulate:6.- simulated simulating simulates
ping:6.- pings pinging pinged
tray:6.3 trays
tariff:6.- tariffs
sincere:6.3 sincerest
marketplace:6.- marketplaces
discard:6.4 discarded discarding discards
bracelet:6.2 bracelets
artery:6.3 arteries
plaintiff:6.- plaintiffs
squirrel:6.- squirrels
despair:6.2 despairing despaired despairs
shred:6.- shredded shreds shredding
mosquito:6.2 mosquitoes mosquitos
kindle:6.- kindling kindled kindles
epidemic:6.- epidemics
partition:6.- partitions partitioned partitioning
milestone:6.- milestones
kitten:6.2 kittens
shorten:6.- shortened shortening shortens
slut:6.- sluts
rehearsal:6.3 rehearsals
homosexual:6.- homosexuals
nationality:6.0 nationalities
broadcaster:6.3 broadcasters
microwave:6.3 microwaves microwaved microwaving
eighty:6.0 eighties
flop:6.- flops flopped flopping
bulletin:6.2 bulletins
trillion:6.- trillions
divert:6.3 diverted diverting diverts
avenger:6.- avengers
respondent:6.- respondents
weep:6.1 weeping wept weeps
differential:6.- differentials
deliberate:6.3 deliberating deliberated
pickle:6.3 pickles pickled pickling
twitch:6.4 twitching twitches twitched
autonomy:6.-
behavioral:6.-
correlation:6.5
dough:6.-
endangered:6.1
fictional:6.3
fragile:6.-
granite:6.-
hardy:6.-
judiciary:6.-
lethal:6.-
logistics:6.-
mickey:6.-
morality:6.3
prestigious:6.3
sovereignty:6.-
sunlight:6.1
symbolic:6.3
yourselves:6.-
newborn:6.2 newborns
veil:6.- veiled veils veiling
picnic:6.0 picnics picnicking
marina:6.- marinas
calf:6.2 calves
lengthy:6.3 lengthier
nickel:6.- nickels
brotherhood:6.2 brotherhoods
assassin:6.- assassins
backpack:6.2 backpacks
notebook:6.0 notebooks
impulse:6.3 impulses
merry:6.0 merrier
ivory:6.2 ivories
adolescent:6.- adolescents
pointer:6.- pointers
slack:6.4 slacks slacking slacker slacked
sofa:6.0 sofas
roam:6.3 roaming roamed roams
combo:6.- combos
outsider:6.3 outsiders
daylight:6.1 daylights
folder:6.1 folders
saddle:6.- saddled saddles saddling
sniper:6.- snipers
capsule:6.2 capsules
brag:6.3 bragging bragged brags
repay:6.2 repaid repaying repays
bribe:6.4 bribes bribed bribing
balcony:6.1 balconies
descendant:6.- descendants
template:6.- templates
attacker:6.- attackers
barber:6.1 barbers
valentine:6.3 valentines
heap:6.3 heaps heaped heaping
gag:6.- gags gagging gagged
adhere:6.5 adhering adhered adheres
relocate:6.- relocated relocating relocates
perfume:6.1 perfumes perfumed
disconnect:6.3 disconnected disconnecting disconnects
constable:6.- constables
jumper:6.2 jumpers
enclose:6.2 enclosed enclosing encloses
serum:6.- sera serums
cling:6.- clinging clung clings
soar:6.3 soaring soared soars
solicitor:6.- solicitors
giggle:6.2 giggles giggling giggled
synthesis:6.5 syntheses
altar:6.3 altars
arbitrary:6.-
autonomous:6.5
blogger:6.2
censorship:6.-
desirable:6.3
devastating:6.2
favorable:6.2
feminism:6.-
gasoline:6.-
genesis:6.-
geographical:6.2
governmental:6.3
incomplete:6.-
secondly:6.3
spinal:6.-
successive:6.3
therapeutic:6.-
timely:6.2
uranium:6.-
volleyball:6.0
cereal:6.1 cereals
furnish:6.2 furnished furnishing furnishes
jade:6.2 jaded jades
metaphor:6.3 metaphors
sorrow:6.2 sorrows
incur:6.3 incurred incurring incurs
disregard:6.3 disregarded disregarding disregards
sperm:6.- sperms
flick:6.4 flicks flicked flicking
sparkle:6.2 sparkling sparkles sparkled
mammal:6.- mammals
garment:6.2 garments
congratulate:6.2 congratulated congratulating congratulates
reprint:6.3 reprinted reprints reprinting
settler:6.2 settlers
vegetarian:6.2 vegetarians
liberate:6.2 liberated liberating liberates
reproduction:6.- reproductions
rite:6.3 rites
humour:6.2 humoured humours
moan:6.- moaning moans moaned
catalyst:6.3 catalysts
challenger:6.- challengers
bibliography:6.- bibliographies
gamble:6.- gambled gambles
annex:6.5 annexed annexing annexes
mortar:6.3 mortars
mutant:6.- mutants
articulate:6.3 articulated articulating articulates
rust:6.- rusted rusting rusts
conquest:6.3 conquests
axe:6.3 axed axing
cuisine:6.- cuisines
elf:6.- elves
cancellation:6.- cancellations
refusal:6.2 refusals
speculate:6.4 speculated speculating speculates
fart:6.- farts farting farted
valuation:6.- valuations
parcel:6.2 parcels
disagreement:6.2 disagreements
disciple:6.3 disciples
activation:6.- activations
acclaim:6.- acclaimed
scrape:6.- scraping scraped scrapes
sob:6.3 sobbing sobs sobbed
digest:6.3 digested digesting digests
precedent:6.- precedents
compression:6.3 compressions
preside:6.- presiding presided presides
constituency:6.- constituencies
pest:6.- pests
planner:6.- planners
manor:6.- manors
bald:6.2 balder
atmospheric:6.4
cardiac:6.-
doe:6.-
enthusiastic:6.2
exploitation:6.4
genetics:6.2
heroic:6.-
nationally:6.-
paperwork:6.3
promptly:6.3
skating:6.1
skiing:6.1
steadily:6.2
treason:6.-
urine:6.-
vanilla:6.-
cutter:6.- cutters
vodka:6.- vodkas
crunch:6.- crunching crunches crunched
certainty:6.2 certainties
torch:6.3 torches
tract:6.4 tracts
oversight:6.- oversights
vocabulary:6.1 vocabularies
commute:6.3 commuting commuted commutes
sickness:6.2 sicknesses
felony:6.- felonies
exhaust:6.3 exhausts
salute:6.- salutes saluting saluted
mafia:6.- mafias
tonne:6.- tonnes
premise:6.4 premised
goalkeeper:6.2 goalkeepers
hierarchy:6.- hierarchies
nerd:6.- nerds
astronaut:6.1 astronauts
rewrite:6.2 rewritten rewriting rewrote rewrites
narrator:6.3 narrators
harness:6.2 harnessed harnessing harnesses
denote:6.5 denotes denoted denoting
designation:6.- designations
disgrace:6.3 disgraced
hose:6.- hoses hosed hosing
grin:6.3 grinning grinned grins
diver:6.2 divers
sunrise:7.2 sunrises
psychic:7.- psychics
redeem:7.- redeemed redeeming redeems
inhabit:7.3 inhabited inhabiting inhabits
psychiatrist:7.4 psychiatrists
sidewalk:7.2 sidewalks
apprentice:7.4 apprentices apprenticed
daisy:7.2 daisies
shrine:7.- shrines
beacon:7.- beacons
coward:7.3 cowards
hostility:7.4 hostilities
unleash:7.- unleashed unleashing unleashes
replicate:7.- replicated replicating replicates
overthrow:7.3 overthrown overthrew overthrowing overthrows
maneuver:7.4 maneuvers maneuvering maneuvered
ache:7.2 aching aches ached
phantom:7.2 phantoms
biscuit:7.0 biscuits
airway:7.- airways
rug:7.3 rugs
outlaw:7.2 outlawed outlaws outlawing
brewer:7.- brewers
distort:7.- distorted distorting distorts
diploma:7.3 diplomas
bulldog:7.- bulldogs
migrate:7.- migrated migrating migrates
apologise:7.1 apologised apologising apologises
immortal:7.3 immortals
afterward:7.2
applause:7.2
calif:7.-
depressing:7.2
dominance:7.-
economically:7.-
humidity:7.-
imagery:7.3
inherent:7.4
inland:7.-
innocence:7.-
ivy:7.-
livestock:7.-
nationalism:7.-
naughty:7.3
notorious:7.2
organizational:7.4
outright:7.-
overly:7.3
straightforward:7.3
telecommunications:7.2
thoughtful:7.3
vicious:7.4
wholly:7.5
peek:7.- peeking peeked peeks
primitive:7.2 primitives
wardrobe:7.2 wardrobes
prom:7.3 proms
directive:7.- directives
hooker:7.- hookers
seeker:7.- seekers
dart:7.- darts darting darted
awe:7.3 awed
shrimp:7.2 shrimps
discriminate:7.3 discriminated discriminating discriminates
infinity:7.- infinities
rainfall:7.2 rainfalls
greenhouse:7.2 greenhouses
poop:7.- pooping pooped poops
vulnerability:7.- vulnerabilities
gadget:7.4 gadgets
nipple:7.- nipples
prohibition:7.2 prohibitions
temptation:7.3 temptations
thrill:7.3 thrills
timer:7.- timers
parole:7.- paroled paroles
organise:7.1 organising organises
muse:7.3 muses musings mused musing
hopeful:7.2 hopefuls
recorder:7.- recorders
isolate:7.4 isolating isolates
spokesman:7.3 spokesmen
contender:7.- contenders
aisle:7.1 aisles
microphone:7.3 microphones
thug:7.- thugs
extraction:7.- extractions
withhold:7.- withheld withholding withholds
python:7.- pythons
stabilize:7.5 stabilized stabilizing stabilizes
censor:7.- censored censors censoring
comb:7.1 combs combing combed
rendering:7.4 renderings
captive:7.3 captives
protagonist:7.4 protagonists
lecturer:7.3 lecturers
mesh:7.5 meshes meshed meshing
multiply:7.3 multiplied multiplying multiplies
newsletter:7.- newsletters
beginner:7.1 beginners
alignment:7.4 alignments
accidental:7.2
addicted:7.3
athletics:7.3
basics:7.-
broadly:7.3
calcium:7.-
collectively:7.-
evolutionary:7.-
geological:7.4
globally:7.3
inadequate:7.3
intentionally:7.2
reckless:7.-
redemption:7.-
stimulus:7.-
twilight:7.-
unprecedented:7.-
willingness:7.2
woody:7.-
worthless:7.3
boulder:7.- boulders
exemption:7.- exemptions
firefighter:7.2 firefighters
breaker:7.- breakers
duplicate:7.3 duplicated duplicates duplicating
inferior:7.- inferiors
hallway:7.- hallways
fortress:7.- fortresses
neuron:7.- neurons
proxy:7.- proxies
preacher:7.4 preachers
aspiration:7.3 aspirations
kindergarten:7.- kindergartens
fishery:7.- fisheries
classmate:7.0 classmates
deficiency:7.2 deficiencies
deceive:7.3 deceived deceiving deceives
allocation:7.- allocations
tyre:7.- tyres
enrich:7.2 enriched enriching enriches
pedal:7.3 pedals pedaling pedalling
finalist:7.- finalists
emit:7.- emitted emitting emits
atlas:7.- atlases
defy:7.3 defying defied defies
garner:7.- garnered garnering garners
vibration:7.3 vibrations
fatty:7.- fatties
antibody:7.- antibodies
enthusiast:7.2 enthusiasts
symphony:7.1 symphonies
benchmark:7.- benchmarks benchmarking benchmarked
snail:7.4 snails
grandpa:7.0 grandpas
prank:7.- pranks
insurer:7.- insurers
inheritance:7.4 inheritances
prophecy:7.- prophecies
damp:7.2 damper damping dampers damped
loom:7.4 looming looms loomed
alternatively:7.3
bidding:7.3
dioxide:7.2
eighteen:7.0
enjoyment:7.2
homemade:7.-
honorable:7.3
infectious:7.3
insulin:7.-
obesity:7.-
reliance:7.-
reluctant:7.3
respiratory:7.3
retention:7.4
rotten:7.2
sympathetic:7.3
taxation:7.-
pup:7.- pups
maximize:7.- maximizing maximized maximizes
denounce:7.5 denounced denouncing denounces
programmer:7.3 programmers
algebra:7.- algebras
dilemma:7.3 dilemmas
filthy:7.- filthiest
uprising:7.- uprisings
enlarge:7.- enlarged enlarging enlarges
devise:7.- devised devising devises
brewery:7.3 breweries
deport:7.- deported deporting
spoiler:7.- spoilers
whine:7.- whining whines whined
spicy:7.2 spicier
crisp:7.1 crisps crisper
cedar:7.- cedars
starve:7.3 starved starves
ethnicity:7.- ethnicities
smuggle:7.- smuggling smuggled
linger:7.3 lingering lingers lingered
registry:7.- registries
villager:7.3 villagers
coaster:7.- coasters
plaque:7.4 plaques
fungus:7.- fungi
scarf:7.1 scarves scarfs
precaution:7.- precautions
parasite:7.4 parasites
conception:7.3 conceptions
purge:7.- purged purging purges
palette:7.- palettes
aboriginal:7.3 aboriginals
camel:7.2 camels
intensify:7.- intensified intensifies intensifying
atheist:7.- atheists
rapist:7.- rapists
pigeon:7.4 pigeons
cherish:7.2 cherished cherishing cherishes
hustle:7.- hustling hustled hustles
grease:7.- greased greasing greases
violin:7.1 violins
stink:7.3 stinks stinking stank stunk
covenant:7.- covenants
contaminate:7.3 contaminated contaminating contaminates
chuckle:7.2 chuckles chuckled chuckling
validate:7.- validated validating validates
strait:7.3 straits
viewpoint:7.2 viewpoints
jelly:7.1 jellies
mash:7.2 mashed mashing
payroll:7.- payrolls
automation:7.-
broncos:7.-
cavalry:7.-
colorful:7.1
communism:7.-
decisive:7.3
decorative:7.3
definitive:7.-
eternity:7.2
freestyle:7.-
hairy:7.3
ironic:7.5
luggage:7.2
madame:7.3
midwest:7.-
predominantly:7.-
providence:7.-
reproductive:7.-
righteous:7.-
sticky:7.2
sufficiently:7.3
thankfully:7.-
unpleasant:7.1
unrelated:7.2
vacant:7.3
vicinity:7.5
wan:7.-
warmth:7.2
disco:7.1 discos
misunderstanding:7.2 misunderstandings
miniature:7.3 miniatures
cartridge:7.- cartridges
wedge:7.- wedges wedged
disruption:7.- disruptions
compress:7.3 compressed compressing compresses
monarch:7.- monarchs
polymer:7.- polymers
songwriter:7.- songwriters
disturbance:7.2 disturbances
hymn:7.- hymns
ascend:7.- ascending ascended ascends
apparatus:7.- apparatuses
impair:7.2 impaired impairs impairing
joker:7.- jokers
rainy:7.0 rainier
gore:7.- goring gored gores
credential:7.4 credentials credentialing
squat:7.- squats squatting squatted
pint:7.3 pints
fibre:7.3 fibres
orgasm:7.- orgasms
ensemble:7.- ensembles
martyr:7.- martyrs martyred
whiskey:7.3 whiskeys
puff:7.- puffs puffed puffing
invoke:7.3 invoked invoking invokes
woodland:7.- woodlands
warranty:7.2 warranties
behold:7.- beheld beholding
convoy:7.- convoys
protector:7.- protectors
advertiser:7.- advertisers
affirm:7.- affirmed affirming affirms
restraint:7.- restraints
endeavor:7.3 endeavors endeavored endeavoring
invalid:7.- invalids
crank:7.- cranked cranking cranks
stove:7.1 stoves
haircut:7.0 haircuts
leftist:7.- leftists
reassure:7.4 reassuring reassured reassures
hurdle:7.- hurdles hurdling
cautious:7.2
destined:7.-
efficiently:7.-
encouragement:7.2
fascist:7.-
harmless:7.3
horny:7.-
hygiene:7.3
imaginary:7.2
inconsistent:7.-
loudly:7.1
northwestern:7.2
oppression:7.2
patriotic:7.3
populated:7.-
probable:7.3
probation:7.-
starving:7.3
subjective:7.-
surroundings:7.3
traumatic:7.4
recreate:7.- recreated recreating recreates
duel:7.3 duels dueling duelling
confrontation:7.- confrontations
bounty:7.- bounties
disappearance:7.3 disappearances
sweetheart:7.1 sweethearts
lightweight:7.- lightweights
wig:7.- wigs
tame:7.3 tamed taming tamer tames
restructure:7.- restructuring restructured
excerpt:7.- excerpts excerpted
disrespect:7.- disrespected disrespecting disrespects
pancake:7.3 pancakes
sermon:7.- sermons
queer:7.3 queers
assertion:7.4 assertions
reclaim:7.2 reclaimed reclaiming reclaims
hum:7.- humming hums hummed
evacuation:7.3 evacuations
genome:7.4 genomes
indictment:7.- indictments
compartment:7.- compartments
formulate:7.4 formulated formulating formulates
confederate:7.- confederates confederated
iris:7.- irises
subdivision:7.3 subdivisions
stereo:7.- stereos
extinction:7.2 extinctions
syrup:7.- syrups
dictator:7.3 dictators
bun:7.3 buns
contradict:7.3 contradicts contradicted contradicting
rabbi:7.- rabbis
dummy:7.- dummies
cavity:7.4 cavities
attendant:7.- attendants
halo:7.- halos
veto:7.- vetoed vetoes vetoing
cigar:7.- cigars
transformer:7.- transformers
acquaintance:7.2 acquaintances
legislator:7.3 legislators
salvage:7.4 salvaged salvaging
specialise:7.2 specialised specialising specialises
literal:7.3 literals
embarrassment:7.2 embarrassments
cater:7.- catered caters
cushion:7.2 cushions cushioned cushioning
mitigate:7.- mitigating mitigated mitigates
flint:7.- flints
allergic:7.2
bliss:7.4
bodily:7.-
collaborative:7.4
constructive:7.-
cosmic:7.5
definite:7.2
developmental:7.-
ecological:7.2
fertility:7.-
foremost:7.-
jointly:7.-
metabolism:7.-
omega:7.-
parental:7.2
prevalent:7.-
questionable:7.-
sociology:7.-
traction:7.-
trout:7.-
unwanted:7.2
visibility:7.-
wherein:7.-
sewer:7.- sewers
robe:7.- robes robed
commemorate:7.3 commemorating commemorated commemorates
wallpaper:7.- wallpapers
continuity:7.4 continuities
whoop:7.- whoops whooping whooped
bravo:7.- bravos
dis:7.- dissing dissed
sabotage:7.- sabotaging sabotaged sabotages
lust:7.4 lusts lusting lusted
sprinkle:7.- sprinkled sprinkling sprinkles
lizard:7.- lizards
velvet:7.- velvets
drainage:7.- drainages
summarize:7.2 summarized summarizes summarizing
idle:7.3 idling idler idled
thickness:7.3 thicknesses
substrate:7.- substrates
swipe:7.- swiping swiped swipes
analogy:7.3 analogies
enlighten:7.- enlightened enlightening
mattress:7.- mattresses
voucher:7.- vouchers
squadron:7.- squadrons
perk:7.- perks perked
quarry:7.4 quarries quarrying quarried
ape:7.2 apes aping
arcade:7.- arcades
crest:7.- crested crests cresting
razor:7.2 razors
recount:7.- recounts recounted recounting
indulge:7.3 indulging indulged indulges
inhibit:7.- inhibits inhibited inhibiting
dent:7.- dents dented
theorem:7.- theorems
steroid:7.- steroids
wrestler:7.- wrestlers
discontinue:7.- discontinued discontinuing
auxiliary:7.2 auxiliaries
disperse:7.5 dispersed dispersing disperses
cruelty:7.3 cruelties
foe:7.- foes
psycho:7.- psychos
cache:7.- caches caching cached
bikini:7.3 bikinis
mentality:7.- mentalities
promoter:7.- promoters
comet:7.2 comets
blush:7.2 blushing blushes blushed
bunker:7.- bunkers
swimmer:7.2 swimmers
stride:7.3 strides strode striding
rename:7.- renamed renaming renames
reviewer:7.- reviewers
amusement:7.1 amusements
cramp:7.- cramps cramped cramping
paw:7.3 paws pawing
abundant:7.2
comparative:7.1
credible:7.4
delightful:7.2
fairness:7.-
floral:7.-
fundamentally:7.-
guts:7.3
hearted:7.2
insufficient:7.3
lunar:7.-
maternal:7.4
offspring:7.4
outrageous:7.3
polo:7.3
remarkably:7.3
simplicity:7.4
softly:7.1
surrey:7.-
tesla:7.-
theological:7.-
undercover:7.-
vegetation:7.4
internship:7.- internships
noun:7.1 nouns
rattle:7.3 rattling rattled rattles
flap:7.3 flaps flapping flapped
bankrupt:7.3 bankrupted bankrupting
fingerprint:7.- fingerprints fingerprinting fingerprinted
deteriorate:7.- deteriorated deteriorating deteriorates
willow:7.- willows
heath:7.- heaths
macro:7.- macros
vista:7.- vistas
rave:7.- raving raves raved ravings
jeep:7.- jeeps
applaud:7.2 applauded applauding applauds
devotion:7.2 devotions
panda:7.- pandas
glacier:7.- glaciers
optimize:7.- optimized optimizing optimizes
tally:7.- tallied tallies tallying
omit:7.- omitted omitting omits
vanity:7.3 vanities
creditor:7.- creditors
apostle:7.5 apostles
extremist:7.- extremists
limestone:7.- limestones
encode:7.- encoding encoded encodes
monastery:7.3 monasteries
tweak:7.- tweaks tweaking tweaked
posture:7.4 posturing postures
avatar:7.- avatars
dim:7.3 dimmed dimmer dimming dims
inconvenience:7.- inconveniences inconvenienced
grieve:7.3 grieving grieved grieves
compass:7.- compasses
stroll:7.- strolling strolled strolls
authorization:7.- authorizations
mil:7.- mils
overtake:7.3 overtaken overtaking overtook overtakes
analog:7.- analogs
devastate:7.2 devastated devastates
cola:7.1 colas
bumper:7.3 bumpers
flagship:7.- flagships
crust:7.- crusts crusted
diaper:7.2 diapers
scorer:7.- scorers
pact:7.- pacts
comprehend:7.- comprehending comprehended comprehends
waiter:7.0 waiters
hardship:7.2 hardships
wed:7.3 wedded weds
upright:7.3 uprights
nightclub:7.3 nightclubs
dungeon:7.- dungeons
vineyard:7.- vineyards
conform:7.4 conforming conforms conformed
slick:7.- slicker slicks slickers
pneumonia:7.3 pneumoniae
supper:7.1 suppers
amusing:7.2
dementia:7.-
geology:7.2
heavenly:7.2
horrific:7.-
neural:7.-
nineteenth:7.-
nitrogen:7.-
norms:7.4
phenomenal:7.4
photographic:7.-
predictable:7.3
professionally:7.-
resurrection:7.-
spatial:7.5
stainless:7.-
statutory:7.-
stellar:7.-
stubborn:7.2
tightly:7.2
turf:7.-
unusually:7.2
lateral:7.- laterals
cuff:7.3 cuffs cuffed cuffing
overturn:7.3 overturned overturning overturns
brow:7.- brows
dismissal:7.- dismissals
tempo:7.- tempos
lipstick:7.- lipsticks
chalk:7.- chalked chalking chalks
renovate:7.- renovated renovating
coma:7.3 comas
stagger:7.3 staggering staggered staggers
enhancement:7.- enhancements
psalm:7.- psalms
prairie:7.- prairies
soften:7.- softened softening softens
ambush:7.- ambushed ambushes ambushing
dissent:7.- dissenting dissented dissents
withstand:7.- withstood withstanding withstands
librarian:7.2 librarians
reinforcement:7.3 reinforcements
horrify:7.2 horrifying horrified
glitter:7.- glittering glitters glittered
termination:7.- terminations
persona:7.- personas personae
embody:7.5 embodied embodies embodying
chap:7.- chaps chapped
sever:7.- severed severing severs
lurk:7.- lurking lurks lurked
replica:7.3 replicas
hog:7.- hogs hogging
cork:7.- corks corked
peg:7.3 pegged pegs pegging
persecution:7.4 persecutions
squash:7.3 squashed squashing squashes
lever:7.- levers
oyster:7.- oysters
trumpet:7.2 trumpets trumpeting trumpeted
dismantle:7.- dismantled dismantling dismantles
alloy:7.- alloys
lantern:7.- lanterns
smoker:7.2 smokers
classy:7.4 classier classiest
tumble:7.2 tumbling tumbled tumbles
gasp:7.3 gasping gasped gasps
misunderstand:7.3 misunderstood misunderstands
defer:7.- deferred deferring defers
mound:7.- mounds
cracker:7.- crackers
anticipation:7.3 anticipations
jealousy:7.- jealousies
demolish:7.3 demolished demolishing demolishes
batter:7.4 batters battering
mediate:7.5 mediated mediating mediates
realization:7.3 realizations
sucker:7.- suckers suckered
dissertation:7.- dissertations
despise:7.3 despised despises despising
ark:7.-
armour:7.-
chandler:7.-
disciplinary:7.-
eligibility:7.-
finite:7.-
forensic:7.4
forthcoming:7.3
glucose:7.-
greedy:7.1
ideally:7.3
infamous:7.-
inspirational:7.3
internally:7.-
lifelong:7.2
maths:7.0
naive:7.4
noticeable:7.2
prestige:7.3
relevance:7.-
remotely:7.4
rigid:7.-
spacecraft:7.-
splendid:7.-
unreasonable:7.3
unsure:7.3
upwards:7.-
veterinary:7.-
vivid:7.2
affiliation:7.- affiliations
shrug:7.3 shrugged shrugs shrugging
revoke:7.- revoked revoking revokes
hinder:7.5 hindered hindering hinders
salty:7.3 saltier
alteration:7.- alterations
tread:7.3 treading treads trodden trod
quad:7.- quads
observatory:7.- observatories
helm:7.5 helms helmed
beetle:7.- beetles
youngster:7.- youngsters
prick:7.3 pricks pricked pricking
referral:7.- referrals
contention:7.- contentions
lava:7.3 lavas
inventor:7.3 inventors
drummer:7.- drummers
refrain:7.3 refrained refraining refrains
reconsider:7.3 reconsidered reconsidering
insecurity:7.- insecurities
hover:7.3 hovering hovered hovers
hoop:7.- hoops hooping
tracker:7.- trackers
quota:7.- quotas
sniff:7.3 sniffing sniffed sniffs
shuffle:7.- shuffling shuffled shuffles
acceleration:7.- accelerations
shin:7.- shins shinning
subtitle:7.3 subtitles subtitled subtitling
feud:7.- feuds feuding
plaster:7.4 plastered plastering plasters
oriental:7.- orientals
reconcile:7.5 reconciled reconciling reconciles
ale:7.- ales
quarantine:7.3 quarantined quarantines quarantining
inscription:7.2 inscriptions
clamp:7.- clamps clamping clamped
buff:7.- buffs buffing buffed
mould:7.3 moulded moulding moulds mouldings
appropriately:7.3
arrogant:7.3
baggage:7.2
ceramic:7.-
clergy:7.-
comfortably:7.3
contempt:7.3
ecology:7.2
emergence:7.3
endurance:7.3
erotic:7.-
exceptionally:7.3
frightened:7.1
homosexuality:7.-
ironically:7.3
jewellery:7.0
laden:7.-
medicaid:7.-
overweight:7.1
potent:7.3
reverend:7.-
scrutiny:7.4
singular:7.1
systemic:7.-
thereof:7.-
thirsty:7.1
unchanged:7.3
understandable:7.3
vain:7.2
whereby:7.-
worthwhile:7.2
waive:7.- waived waiving waives
craving:7.4 cravings
mist:7.3 mists misting
crumble:7.4 crumbling crumbled crumbles
smear:7.- smeared smears smearing
bakery:7.2 bakeries
thinker:7.3 thinkers
boulevard:7.- boulevards
courier:7.- couriers
exclusion:7.3 exclusions
ghetto:7.3 ghettos
scanner:7.- scanners
siren:7.- sirens
sophomore:7.2 sophomores
hinge:7.- hinges hinged
oracle:7.- oracles
garrison:7.- garrisons garrisoned
oxide:7.- oxides
nucleus:7.2 nuclei
crusade:7.- crusades crusading
sideline:7.- sidelines sidelined
augment:7.- augmented augmenting augments
alphabet:7.2 alphabets
creed:7.- creeds
stigma:7.- stigmas stigmata
propel:7.- propelled propelling propels
lobster:7.- lobsters
dime:7.3 dimes
hare:7.- hares haring
gill:7.- gills
pilgrim:7.1 pilgrims
hemisphere:7.- hemispheres
hen:7.- hens
bleach:7.- bleaching bleached
volatile:7.- volatiles
cloak:7.4 cloaked cloaks cloaking
glaze:7.- glazed glazing glazes
residency:7.- residencies
bisexual:7.- bisexuals
hamlet:7.- hamlets
revisit:7.- revisited revisiting revisits
instability:7.- instabilities
bluff:7.- bluffs bluffing
aerospace:7.-
aluminium:7.3
analytical:7.-
asthma:7.-
bacterial:7.-
childish:7.3
eventual:7.-
firstly:7.3
greed:7.-
inflammation:7.3
longtime:7.-
null:7.-
owing:7.2
paramount:7.5
paranoid:7.-
popcorn:7.2
quantitative:7.-
rightly:7.3
solitary:7.5
unpaid:7.-
unsuccessful:7.3
yen:7.-
earring:7.1 earrings
overhaul:7.- overhauled overhauling overhauls
arbitration:7.- arbitrations
reconciliation:7.5 reconciliations
approximate:7.3 approximated approximating approximates
spectacle:7.3 spectacles
ordinance:7.- ordinances
pike:7.- pikes
allegiance:7.- allegiances
gorilla:7.2 gorillas
lawmaker:7.3 lawmakers
fest:7.- fests
friction:7.- frictions
caller:7.2 callers
waterfall:7.2 waterfalls
donkey:7.3 donkeys
furnace:7.- furnaces
wield:7.- wielding wielded wields
usher:7.3 ushered ushers ushering
announcer:7.- announcers
takeover:7.- takeovers
salesman:7.2 salesmen
homeowner:7.- homeowners
almond:7.- almonds
peripheral:7.- peripherals
overload:7.- overloaded overloading overloads
gangster:7.3 gangsters
dialect:7.- dialects
flashback:7.4 flashbacks
continuation:7.- continuations
cartel:7.- cartels
functionality:7.3 functionalities
swarm:7.2 swarming swarms swarmed
induction:7.4 inductions
fling:7.- flung flinging flings
penetration:7.- penetrations
enclosure:7.- enclosures
precinct:7.- precincts
crossover:7.- crossovers
consolidation:7.- consolidations
footprint:7.- footprints
learner:7.1 learners
newcomer:7.2 newcomers
disappoint:7.2 disappoints
riddle:7.2 riddled riddles
almighty:7.-
amino:7.-
apparel:7.-
auburn:7.-
bilateral:7.-
cholesterol:7.-
deluxe:7.-
downstairs:7.1
empathy:7.-
hydraulic:7.-
incapable:7.-
inflammatory:7.3
insanity:7.-
insecure:7.4
intentional:7.-
mayo:7.-
motto:7.2
occupational:7.4
onset:7.-
petrol:7.1
presently:7.-
prose:7.3
prostitution:7.-
radioactive:7.-
sponsorship:7.4
sunglasses:7.1
unarmed:7.-
unfinished:7.-
unhealthy:7.1
unlawful:7.-
unpopular:7.3
voluntarily:7.4
deity:7.- deities
stump:7.- stumps stumped stumping
redesign:7.- redesigned redesigning redesigns
monarchy:7.- monarchies
vaccination:7.- vaccinations
remnant:7.- remnants
pottery:7.2 potteries
shale:7.- shales
sac:7.- sacs
rhino:7.- rhinos
freelance:7.- freelancing
beaver:7.2 beavers
relic:7.3 relics
moor:7.5 moors moored mooring
rash:7.3 rashes
cuddle:7.- cuddling cuddles cuddled
verge:7.- verging verges
installment:7.- installments
asteroid:7.- asteroids
unload:7.3 unloading unloaded unloads
sponge:7.2 sponges sponging
autograph:7.- autographs autographed
baseline:7.- baselines
misuse:7.- misused misusing misuses
jaguar:7.- jaguars
quotation:7.3 quotations
irregular:7.2 irregulars
warden:7.- wardens
authorise:7.3 authorised authorising authorises
disable:7.2 disabling disables
signify:7.3 signifies signifying signified
confer:7.- conferred confers conferring
orchard:7.4 orchards
residue:7.5 residues
contingent:7.- contingents
toxin:7.- toxins
bidder:7.- bidders
beneficiary:7.5 beneficiaries
nurture:7.- nurturing nurtured nurtures
savior:7.- saviors
bale:7.- bales baling
startle:7.3 startling startled startles
taper:7.- tapered tapering tapers
gravel:7.- gravels
caravan:7.3 caravans
shutter:7.- shutters shuttered shuttering
juicy:7.2 juiciest
piston:7.- pistons
sinner:7.- sinners
badger:7.- badgers badgering badgered
aggravate:7.- aggravated aggravating aggravates
abnormal:7.2
accredited:7.-
ample:7.3
apex:7.-
apocalypse:7.-
backward:7.3
bingo:7.-
cubic:7.-
diplomacy:7.-
downward:7.2
eco:7.2
energetic:7.1
funk:7.3
greatness:7.3
grilled:7.1
hazardous:7.3
hopeless:7.2
hourly:7.3
indirectly:7.2
infrared:7.-
linguistic:7.-
marginal:7.4
masculine:7.-
ninety:7.0
outdoors:7.2
preferably:7.3
proudly:7.3
recurring:7.-
relaxation:7.3
respectable:7.2
respectful:7.-
routinely:7.-
scum:7.-
severity:7.-
shady:7.-
spontaneous:7.4
unexpectedly:7.2
upward:7.2
vogue:7.-
volcanic:7.-
wildly:7.2
caste:7.- castes
clipper:7.- clippers
hash:7.- hashing hashes hashed
heartbeat:7.- heartbeats
transmitter:7.5 transmitters
breeder:7.- breeders
reap:7.4 reaping reaped reaps
blackberry:7.- blackberries
shopper:7.2 shoppers
inflate:7.3 inflated inflating inflates
novelist:7.2 novelists
duct:7.- ducts
waiver:7.- waivers
cruiser:7.- cruisers
hound:7.- hounds hounded hounding
evoke:7.4 evoked evokes evoking
dilute:7.- diluted diluting dilutes
mart:7.- marts
ignite:7.- ignited igniting ignites
buckle:7.- buckled buckles buckling
piper:7.- pipers
ransom:7.- ransomed ransoms
consortium:7.- consortia
paddle:7.2 paddling paddles paddled
overdose:7.- overdoses overdosed overdosing
locomotive:7.5 locomotives
sow:7.- sowing sown sowed sows
kneel:7.3 kneeling knelt kneels kneeled
tug:7.3 tugging tugs tugged
mascot:7.- mascots
heater:7.2 heaters
chromosome:7.- chromosomes
wink:7.3 winking winks winked
betrayal:7.- betrayals
shovel:7.- shovels shoveling shoveled shovelling
dunk:7.- dunks dunking dunked
gin:7.- gins
recite:7.2 recited reciting recites
guitarist:7.2 guitarists
graze:7.- grazing grazed grazes
barbecue:7.1 barbecues barbecued barbecuing
grim:7.3 grimmer
glare:7.3 glaring glared glares
housewife:7.3 housewives
chemist:7.2 chemists
robber:7.- robbers
imperative:7.3 imperatives
perimeter:7.- perimeters
crate:7.- crates crated
akin:7.-
beware:7.-
cinnamon:7.-
compulsory:8.3
contamination:8.-
dietary:8.-
domination:8.4
flora:8.-
gamma:8.-
haired:8.-
manually:8.-
meaningless:8.4
moody:8.3
pentagon:8.3
premature:8.-
quartz:8.-
responsive:8.-
stimulation:8.3
stylish:8.2
tidal:8.-
trousers:8.0
unwilling:8.3
validity:8.-
varsity:8.-
verification:8.-
whichever:8.2
wrath:8.-
yuan:8.-
zen:8.-
pandemic:8.3 pandemics
collide:8.5 collided colliding collides
freezer:8.2 freezers
novelty:8.3 novelties
yeast:8.- yeasts
fuss:8.2 fussing fussed
edible:8.- edibles
turnout:8.- turnouts
customize:8.- customized customizing
dictatorship:8.- dictatorships
fax:8.2 faxed faxes faxing
refrigerator:8.1 refrigerators
seam:8.- seams seamed
cellar:8.3 cellars
weaver:8.- weavers
laurel:8.- laurels
ornament:8.3 ornaments ornamented
overflow:8.- overflowing overflows overflowed
soothe:8.2 soothing soothes soothed
stint:8.- stints
maze:8.- mazes
optimization:8.- optimizations
mare:8.- mares
recess:8.4 recessed recesses
noisy:8.1 noisier noisiest
itch:8.3 itching itches
resin:8.4 resins
canoe:8.4 canoes canoeing
courtyard:8.- courtyards
override:8.- overriding overrides overridden overrode
entail:8.- entails entailed entailing
rift:8.5 rifts
oppress:8.2 oppressed oppressing oppresses
giveaway:8.3 giveaways
pun:8.- puns
revert:8.- reverted reverting reverts
baffle:8.- baffled baffling baffles
pulp:8.- pulps
conserve:8.4 conserved conserving conserves
dell:8.- dells
leftover:8.- leftovers
syndicate:8.- syndicated syndicates
devote:8.3 devoting devotes
paradigm:8.- paradigms
trajectory:8.- trajectories
sap:8.4 saps sapped sapping
apt:8.4
broadband:8.3
dos:8.-
entirety:8.-
exodus:8.4
fallout:8.-
footsteps:8.-
forestry:8.3
helpless:8.2
hyper:8.-
invasive:8.-
irrigation:8.-
lastly:8.3
midway:8.-
moist:8.-
mustard:8.2
negatively:8.3
poetic:8.-
purity:8.4
realism:8.4
scotch:8.-
tinder:8.-
hitter:8.- hitters
subordinate:8.4 subordinates subordinated
imitate:8.2 imitating imitated imitates
breakup:8.3 breakups
socket:8.- sockets
grate:8.- grating grated grates gratings
driveway:8.- driveways
paradox:8.3 paradoxes
incidence:8.- incidences
simulator:8.- simulators
chore:8.- chores
deduction:8.3 deductions
gardener:8.3 gardeners
pesticide:8.- pesticides
motel:8.- motels
gala:8.- galas
legalize:8.- legalized legalizing legalizes
anomaly:8.- anomalies
donut:8.- donuts
enquiry:8.2 enquiries
barge:8.- barges barged barging
sane:8.- saner
marxist:8.- marxists
sect:8.- sects
gland:8.- glands
resonance:8.- resonances
pore:8.- pores poring pored
grad:8.- grads
yarn:8.- yarns
jockey:8.- jockeys jockeying
mustang:8.- mustangs
handler:8.- handlers
litre:8.1 litres
trooper:8.- troopers
gale:8.5 gales
rein:8.- reins reining reined
deepen:8.- deepening deepened deepens
freeway:8.- freeways
storey:8.- storeys
gypsy:8.4 gypsies
cupcake:8.- cupcakes
manifesto:8.- manifestos
booster:8.- boosters
auditor:8.- auditors
thorn:8.- thorns
handicap:8.3 handicaps handicapping
peep:8.3 peeps peeping peeped
electorate:8.- electorates
cascade:8.3 cascades cascading cascaded
lapse:8.4 lapsed lapses
hijack:8.3 hijacked hijacking hijacks hijackings
archaeological:8.-
boiled:8.1
cardiovascular:8.-
chic:8.-
communal:8.-
disastrous:8.2
durable:8.4
efficacy:8.-
honeymoon:8.2
ignition:8.-
investigative:8.-
mutually:8.4
obese:8.-
outreach:8.-
procurement:8.-
rigorous:8.-
scenery:8.1
sensory:8.-
skeptical:8.-
sleepy:8.1
smoothly:8.1
suppression:8.-
sushi:8.-
terminology:8.-
theatrical:8.-
unanimous:8.-
unpredictable:8.2
validation:8.-
vengeance:8.-
visually:8.2
mariner:8.5 mariners
eruption:8.3 eruptions
bandit:8.- bandits
expo:8.- expos
exert:8.4 exerted exerting exerts
graft:8.4 grafts grafting grafted
moth:8.- moths
deception:8.- deceptions
dorm:8.3 dorms
emblem:8.- emblems
larva:8.- larvae
scooter:8.3 scooters
hamper:8.5 hampered hampers hampering
inquire:8.3 inquiring inquired inquires
erupt:8.3 erupted erupts erupting
fugitive:8.- fugitives
vase:8.0 vases
scarlet:8.3 scarlets
kernel:8.- kernels
bowel:8.- bowels
gunshot:8.3 gunshots
diversify:8.- diversified diversifying
baton:8.- batons
crater:8.3 craters cratered
culminate:8.- culminating culminated culminates
appropriation:8.- appropriations
caliber:8.- calibers
linen:8.3 linens
contradiction:8.3 contradictions
fabricate:8.5 fabricated fabricating
fascinate:8.2 fascinated fascinates
stash:8.- stashed stashing stashes
eater:8.- eaters
torment:8.4 tormented tormenting torments
pavement:8.3 pavements
envision:8.- envisioned envisioning envisions
flake:8.- flakes flaked flaking
binge:8.- binging binges binged bingeing
traverse:8.3 traversed traversing traverses
satire:8.- satires
destroyer:8.- destroyers
shear:8.- shears shearing shorn sheared
lament:8.5 lamented laments lamenting
ding:8.- dings
adapter:8.- adapters
leopard:8.3 leopards
walnut:8.3 walnuts
rooftop:8.- rooftops
interpreter:8.3 interpreters
unicorn:8.- unicorns
advert:8.2 adverts
coworker:8.- coworkers
libertarian:8.- libertarians
booze:8.- boozing
stein:8.- steins
fetus:8.- fetuses
pavilion:8.- pavilions
activism:8.-
advent:8.3
airborne:8.-
astonishing:8.3
barracks:8.-
chaotic:8.3
commercially:8.4
dusty:8.2
enlightenment:8.-
focal:8.-
frightening:8.1
gladly:8.-
goodwill:8.3
gradual:8.3
honourable:8.3
imminent:8.-
inaugural:8.-
insulation:8.-
irresponsible:8.3
malicious:8.5
muscular:8.4
neutrality:8.-
panties:8.-
peculiar:8.2
proprietary:8.5
prostate:8.-
ripe:8.2
riverside:8.-
scenic:8.2
statistically:8.-
strangely:8.2
susceptible:8.-
theodore:8.-
translator:8.3
unsafe:8.3
vibrant:8.-
grader:8.- graders
speedy:8.- speedier
cove:8.- coves
mythology:8.4 mythologies
blockade:8.- blockaded blockades blockading
paperback:8.- paperbacks
curator:8.5 curators
slab:8.5 slabs
plateau:8.- plateaus plateaued
poppy:8.- poppies
sultan:8.- sultans
fumble:8.- fumbled fumbles fumbling
excavation:8.- excavations
postcard:8.2 postcards
magician:8.2 magicians
distortion:8.3 distortions
impairment:8.- impairments
heavyweight:8.- heavyweights
corporal:8.3 corporals
deportation:8.- deportations
physicist:8.- physicists
mystic:8.- mystics
bamboo:8.- bamboos
whisky:8.3 whiskies
pawn:8.- pawns pawned
suitcase:8.1 suitcases
banquet:8.- banquets banqueting
discomfort:8.2 discomforts
consul:8.- consuls
emerald:8.- emeralds
nugget:8.- nuggets
puck:8.- pucks
symposium:8.- symposia symposiums
displacement:8.- displacements
corpus:8.5 corpora
blackout:8.- blackouts
patty:8.- patties
podium:8.- podiums
debit:8.3 debits debited
latitude:8.- latitudes
kite:8.0 kites kiting
incompetent:8.- incompetents
numb:8.4 numbing numbed numbs
calculator:8.2 calculators
amplify:8.3 amplified amplifying amplifies
pudding:8.3 puddings
keyword:8.- keywords
thirst:8.2 thirsting
safari:8.2 safaris
alleviate:8.4 alleviating alleviated alleviates
rejoice:8.- rejoicing rejoiced rejoices
broaden:8.3 broadening broadened broadens
absorption:8.-
acne:8.-
backlash:8.-
cardboard:8.3
casually:8.3
collateral:8.-
congestion:8.-
daytime:8.3
demise:8.4
dependence:8.-
dire:8.-
distributor:8.3
downhill:8.-
dreadful:8.3
drunken:8.-
earnest:8.2
extinct:8.2
genetically:8.2
herein:8.-
honorary:8.-
immature:8.-
ineffective:8.3
manly:8.-
maternity:8.-
misconduct:8.-
morale:8.-
needless:8.3
optimism:8.3
outdated:8.-
pence:8.1
pornography:8.-
prevalence:8.-
provisional:8.-
rouge:8.-
saturated:8.-
soaked:8.3
softball:8.-
southeastern:8.-
stupidity:8.-
tangible:8.-
trivial:8.3
unofficial:8.3
versatile:8.4
chimney:8.3 chimneys
cleave:8.- cloves cleft clove cleaved cleaves cleaving cloven
tar:8.- tars
pagan:8.- pagans
frown:8.- frowned frowning frowns
affinity:8.- affinities
clad:8.- cladding
autobiography:8.- autobiographies
wrinkle:8.- wrinkles wrinkled wrinkling
checkout:8.2 checkouts
spokesperson:8.- spokespersons
trainee:8.3 trainees
char:8.- charred chars charring
parachute:8.2 parachutes parachuting parachuted
plank:8.- planks planking
barb:8.- barbed barbs
aquatic:8.- aquatics
ration:8.2 rations rationing rationed
mosaic:8.- mosaics
burner:8.- burners
crave:8.4 craved craves
knockout:8.- knockouts
pervert:8.- perverted perverts perverting
shutdown:8.- shutdowns
mummy:8.- mummies
torpedo:8.- torpedoes torpedoed
lumber:8.- lumbering lumbered
rake:8.- raking raked rakes
attic:8.- attics
dagger:8.- daggers
ponder:8.3 pondering pondered ponders
cringe:8.- cringing cringed cringes
demolition:8.4 demolitions
pastry:8.- pastries
antiquity:8.4 antiquities
famine:8.- famines
mango:8.3 mangoes mangos
climax:8.4 climaxes climaxed climaxing
concussion:8.- concussions
nuance:8.- nuanced nuances
aquarium:8.4 aquariums aquaria
darn:8.- darned
granny:8.1 grannies
reflex:8.- reflexes
perpetrator:8.- perpetrators
infringement:8.3 infringements
convene:8.- convened convening convenes
accustom:8.2 accustomed
tuna:8.2 tunas
entitlement:8.- entitlements
plum:8.3 plums
racer:8.- racers
hive:8.- hives
equate:8.- equates equated equating
anthropology:8.4
basil:8.-
decor:8.-
drastically:8.-
evenly:8.2
fashionable:8.2
formidable:8.3
fuzzy:8.-
graffiti:8.-
hugely:8.3
hypocrisy:8.4
inaccurate:8.3
inception:8.-
indefinitely:8.4
kin:8.-
loneliness:8.3
malaria:8.3
narrowly:8.3
negligence:8.-
nexus:8.-
numerical:8.3
obsolete:8.-
ruthless:8.4
samurai:8.-
seafood:8.1
spaghetti:8.1
standpoint:8.-
torque:8.-
unconstitutional:8.-
vocational:8.5
zinc:8.-
mural:8.- murals
refinery:8.3 refineries
columnist:8.2 columnists
atrocity:8.- atrocities
bloc:8.- blocs
evade:8.- evading evaded evades
womb:8.- wombs
bladder:8.- bladders
degrade:8.4 degraded degrades
soak:8.3 soaks
sediment:8.- sediments
loosen:8.- loosened loosening loosens
caucus:8.- caucuses
paddy:8.- paddies
curate:8.5 curated curating curates
avail:8.- availed availing
deter:8.- deterred deterring deters
capitalize:8.- capitalized capitalizing capitalizes
stool:8.3 stools
connector:8.- connectors
contraction:8.- contractions
liter:8.1 liters
qualifier:8.- qualifiers
argentine:8.- argentines
perish:8.- perished perishing perishes
nanny:8.- nannies
rethink:8.- rethinking rethought
hassle:8.- hassles hassled hassling
sneaker:8.- sneakers
crocodile:8.3 crocodiles
ripple:8.- ripples rippling rippled
granddaughter:8.1 granddaughters
yogurt:8.0 yogurts
pineapple:8.2 pineapples
staircase:8.- staircases
headset:8.- headsets
blueprint:8.- blueprints
pear:8.1 pears
rum:8.- rums
inhale:8.2 inhaled inhaling inhales
commend:8.4 commended commends commending
multitude:8.- multitudes
typhoon:8.- typhoons
outing:8.3 outings
moonlight:8.3 moonlighting
infiltrate:8.- infiltrated infiltrating infiltrates
pigment:8.- pigments pigmented
mimic:8.3 mimics
woe:8.- woes
flute:8.2 flutes fluted
worsen:8.3 worsening worsened worsens
resentment:8.- resentments
wavelength:8.- wavelengths
adequately:8.3
amazingly:8.3
bates:8.-
catering:8.3
cocoa:8.3
cozy:8.3
culturally:8.3
disrespectful:8.-
erosion:8.-
handmade:8.-
intimacy:8.-
mileage:8.-
multiplayer:8.-
neon:8.-
northeastern:8.2
nutritional:8.-
ow:8.3
plausible:8.4
precipitation:8.-
southwestern:8.-
standardized:8.-
supremacy:8.-
theoretically:8.-
transitional:8.2
unused:8.-
vinegar:8.3
bowler:8.- bowlers
diner:8.- diners
endeavour:8.3 endeavours endeavoured endeavouring
commuter:8.- commuters
procession:8.- processions
meteor:8.- meteors
muster:8.- mustered mustering
dazzle:8.2 dazzling dazzled dazzles
assassinate:8.- assassinated assassinating
cheque:8.1 cheques
interception:8.- interceptions
manifestation:8.- manifestations
electrode:8.5 electrodes
ridicule:8.- ridiculed ridiculing ridicules
contour:8.- contours contouring contoured
pivot:8.- pivots pivoting pivoted
reconstruct:8.- reconstructed reconstructing reconstructs
fetish:8.- fetishes
beau:8.- beaux
funnel:8.- funnels funneled funneling
tickle:8.3 tickled tickling tickles
seduce:8.- seduced seducing seduces
lookout:8.- lookouts
motif:8.- motifs
coyote:8.- coyotes
orbital:8.- orbitals
fraternity:8.- fraternities
fireplace:8.3 fireplaces
clog:8.3 clogged clogging clogs
raft:8.- rafts rafting
lessen:8.2 lessened lessening lessens
franc:8.- francs
mantle:8.- mantles
remembrance:8.2 remembrances
streamline:8.- streamlined streamlining streamlines
heroine:8.4 heroines
catcher:8.- catchers
steward:8.- stewards
punt:8.- punting punts punted
glide:8.2 gliding glides glided
cyclone:8.- cyclones
gazette:8.- gazetted
bourbon:8.3 bourbons
examiner:8.2 examiners
sprout:8.4 sprouts sprouting sprouted
vale:8.- vales
vile:8.- vilest
cashier:8.- cashiers
courthouse:8.- courthouses
waitress:8.0 waitresses
braid:8.- braided braids braiding
implicate:8.4 implicated implicating implicates
rumble:8.4 rumbling rumbled rumbles
accessory:8.2
aggressively:8.3
amnesty:8.-
astronomy:8.3
coherent:8.3
comfy:8.-
cultivation:8.-
drastic:8.-
fiat:8.-
funky:8.3
gee:8.2
gigantic:8.-
halftime:8.-
inactive:8.-
legitimacy:8.-
morally:8.3
peacefully:8.3
periodic:8.-
seldom:8.3
soy:8.-
statewide:8.3
stationary:8.-
temporal:8.-
unavailable:8.3
universally:8.-
unlucky:8.2
fatality:8.4 fatalities
stripper:8.- strippers
resent:8.4 resented resents resenting
discredit:8.3 discredited discrediting discredits
parrot:8.2 parrots parroting
stomp:8.- stomping stomped stomps
tanker:8.- tankers
liaison:8.4 liaisons
rinse:8.- rinsed rinsing rinses
wrench:8.4 wrenching wrenches wrenched
dune:8.- dunes
insulate:8.- insulated insulating insulates
interrogation:8.5 interrogations
boutique:8.- boutiques
shampoo:8.1 shampoos shampooing
semiconductor:8.- semiconductors
subset:8.- subsets
hue:8.- hues
cadet:8.- cadets
wasp:8.3 wasps
accumulation:8.- accumulations
clinch:8.5 clinched clinching clinches
straighten:8.3 straightened straightening straightens
howl:8.- howling howls howled
perch:8.5 perched perches perching
mixer:8.- mixers
juror:8.3 jurors
entertainer:8.2 entertainers
glitch:8.- glitches
blitz:8.5 blitzed blitzing blitzes
sedan:8.- sedans
confiscate:8.- confiscated confiscating
mast:8.- masts masted
catastrophe:8.3 catastrophes
vapor:8.- vapors
reiterate:8.- reiterated reiterates reiterating
hypothetical:8.5 hypotheticals
weary:8.3 wearied
grower:8.- growers
kangaroo:8.3 kangaroos
scarce:8.- scarcer
tout:8.- touted touting touts
disqualify:8.3 disqualified disqualifying disqualifies
facet:8.- facets faceted
erode:8.- eroded eroding erodes
exposition:8.- expositions
alienate:8.4 alienated alienating alienates
multinational:8.- multinationals
formulation:8.- formulations
equilibrium:8.5 equilibria
converse:8.3 conversing conversed converses
brawl:8.- brawling brawls
muddy:8.3 muddied
sheikh:8.- sheikhs
portrayal:8.4 portrayals
heighten:8.4 heightened heightening heightens
disparity:8.- disparities
borrower:8.- borrowers
cockpit:8.- cockpits
alpine:8.-
ambient:8.-
armored:8.-
bandwidth:8.-
beforehand:8.4
bipolar:8.-
computational:8.-
conceptual:8.-
downstream:8.-
empirical:8.-
faulty:8.3
fertile:8.-
generosity:8.3
gluten:8.-
humane:8.3
humanities:8.-
lawful:8.2
loosely:8.3
metabolic:8.-
nostalgia:8.5
rectangular:8.3
sarcasm:8.4
savannah:8.-
sexist:8.-
sic:8.-
unanimously:8.-
undefeated:8.-
unfamiliar:8.3
vastly:8.-
violently:8.2
wisely:8.-
occupant:8.4 occupants
amplifier:8.3 amplifiers
limp:8.2 limping limped limps
narcotic:8.- narcotics
router:8.- routers
proponent:8.3 proponents
agony:8.3 agonies
stew:8.3 stewed stews stewing
obstruction:8.- obstructions
autopsy:8.- autopsies
loaf:8.2 loaves loafing
pimp:8.- pimps pimping pimped
pasture:8.- pastures pastured
spank:8.- spanking spanked spanks spankings
knob:8.- knobs
embryo:8.- embryos
handbag:8.1 handbags
competence:8.3 competences
pollute:8.1 polluted polluting pollutes
colon:8.3 colons
lighthouse:8.- lighthouses
tidy:8.1 tidying tidied
backdrop:8.- backdrops
reeve:8.- reeves
vibrate:8.3 vibrating vibrates vibrated
outsource:8.- outsourcing outsourced
biker:8.- bikers
raspberry:8.2 raspberries
doorway:8.3 doorways
depiction:8.4 depictions
pronoun:8.2 pronouns
coefficient:8.- coefficients
consulate:8.- consulates
masturbate:8.- masturbating masturbates masturbated
tint:8.- tinted tints tinting
tavern:8.- taverns
prosper:8.3 prospered prospering prospers
generalize:8.3 generalized generalizing generalizes
cradle:8.- cradled cradles cradling
sandstone:8.3 sandstones
booklet:8.3 booklets
fragrance:8.3 fragrances
uplift:8.- uplifting uplifts
ballad:8.3 ballads
theorist:8.3 theorists
delusion:8.- delusions
hitch:8.5 hitched hitching hitches
banish:8.5 banished banishing banishes
adaptive:8.-
addictive:8.-
arthritis:8.-
cv:8.2
dissolution:8.-
evangelical:8.-
exquisite:8.3
factual:8.-
falsely:8.-
fraudulent:8.-
freshly:8.-
homage:8.-
informative:8.2
jasmine:8.-
moose:8.-
onwards:8.-
payday:8.-
perpetual:8.-
physiology:8.-
proliferation:8.5
pseudo:8.-
regeneration:8.-
reminiscent:8.4
rotary:8.-
rusty:8.3
slippery:8.-
suicidal:8.-
thrilling:8.3
underrated:8.-
unidentified:8.-
unrest:8.3
unseen:8.-
utmost:8.-
buffet:8.- buffets buffeted buffeting
reptile:8.- reptiles
reversal:8.- reversals
riff:8.- riffs riffing
ware:8.- waring
reuse:8.- reused reusing
golfer:8.2 golfers
narrate:8.2 narrated narrating narrates
courtroom:8.- courtrooms
diversion:8.3 diversions
blackmail:8.- blackmailed blackmailing
feeder:8.- feeders
helper:8.3 helpers
blazer:8.- blazers
peck:8.- pecking pecked pecks
remodel:8.- remodeling remodeled remodelling remodelled
slump:8.- slumped slumping slumps
axle:8.- axles
dryer:8.- dryers
runaway:8.2 runaways
flux:8.- fluxes
resemblance:8.- resemblances
mule:8.2 mules
turret:8.5 turrets
emulate:8.5 emulated emulating emulates
pathology:8.- pathologies
flatten:8.- flattened flattening flattens
authoritarian:8.- authoritarians
germ:8.3 germs
telegram:8.2 telegrams
odor:8.- odors
madden:8.- maddening
gloss:8.- glosses glossed glossing
beep:8.- beeps beeping beeped
fiddle:8.4 fiddling fiddled fiddles
arse:8.- arses
conditional:8.4 conditionals
resonate:8.4 resonates resonated resonating
slit:8.- slits slitting
bearer:8.- bearers
grit:8.- grits gritted gritting
medic:8.- medics
indict:8.- indicted indicting
scalp:8.- scalping scalps scalped
adorn:8.3 adorned adorning adorns
graveyard:8.- graveyards
tram:8.1 trams
setback:8.3 setbacks
imprint:8.- imprinted imprints imprinting
bestow:8.3 bestowed bestows bestowing
personalize:8.4 personalized personalizing
sling:8.- slung slinging slings
commandment:8.- commandments
denomination:8.- denominations
mobilize:8.- mobilized mobilizing mobilizes
vat:8.- vats
eccentric:8.4 eccentrics
wager:8.- wagering wagers wagered
interviewer:8.0 interviewers
adjustable:8.4
adulthood:8.-
authenticity:8.5
backstage:8.-
breathtaking:8.3
brutality:8.-
calculus:8.-
careless:8.2
cerebral:8.-
cheerful:8.2
cinematic:8.-
communion:8.-
crimson:8.-
curly:8.2
degradation:8.4
dexter:8.-
evidently:8.3
exhausting:8.3
flawless:8.3
gymnastics:8.2
hale:8.-
hereby:8.-
humorous:8.2
indoors:8.2
intercourse:8.-
interestingly:8.-
ness:8.2
nominal:8.-
parsons:8.-
pertaining:8.-
prolific:8.4
proportional:8.5
prosperous:8.2
restless:8.-
rugged:8.-
sarcastic:8.4
scholarly:8.5
segregation:8.-
sinister:8.-
testosterone:8.-
ventilation:8.4
petal:8.- petals
sleeper:8.- sleepers
hectare:8.- hectares
cougar:8.- cougars
biologist:8.- biologists
muffin:8.- muffins
humiliate:8.3 humiliated humiliates
perpetuate:8.4 perpetuating perpetuated perpetuates
wanderer:8.- wanderers
islander:8.3 islanders
lighten:8.3 lightening lightened lightens
lea:8.- leas
improvise:8.- improvised improvising
umpire:8.- umpires umpiring
spree:8.- sprees
relocation:8.- relocations
astronomer:8.2 astronomers
waterway:8.- waterways
baptism:8.- baptisms
cabbage:8.2 cabbages
waterproof:8.3 waterproofing
gunner:8.- gunners
exporter:8.- exporters
burrow:8.- burrows burrowing burrowed
dosage:8.- dosages
meltdown:8.- meltdowns
arouse:8.3 aroused arousing arouses
tango:8.- tangos
seminary:8.- seminaries
surname:8.1 surnames
semifinal:8.- semifinals
imbalance:8.- imbalances
wrapping:8.2 wrappings
foreman:8.3 foremen
toxicity:8.- toxicities
flea:8.1 fleas
launcher:8.- launchers
additive:8.5 additives
excursion:8.3 excursions
thunderstorm:8.1 thunderstorms
rupture:8.- ruptured ruptures rupturing
endowment:8.- endowments
swirl:8.- swirling swirls swirled
barbarian:8.- barbarians
bureaucracy:8.3 bureaucracies
sharpen:8.- sharpened sharpening sharpens
reinstate:8.- reinstated reinstating reinstates
bartender:8.3 bartenders
solvent:8.3 solvents
skipper:8.- skippers skippered
envoy:8.- envoys
faggot:8.- faggots
sparrow:8.3 sparrows
emphasise:8.- emphasised emphasises emphasising
admiration:8.2
aesthetics:8.-
barker:8.-
bravery:8.3
brutally:8.-
calorie:8.4
compatibility:8.-
cortex:8.-
courageous:8.2
cynical:8.4
dynamite:8.-
economical:8.3
elastic:8.4
fluffy:8.-
geometric:8.-
gracious:8.-
humility:8.-
impeachment:8.-
inherently:8.4
jasper:8.-
madam:8.3
marital:8.-
nineteen:8.0
outgoing:8.-
patriotism:8.3
periodically:8.-
plumbing:8.4
readiness:8.-
redundant:8.3
slender:8.-
sloppy:8.3
societal:8.-
superiority:8.-
surreal:8.-
unreal:8.-
wartime:8.3
lesion:8.- lesions
hypocrite:8.4 hypocrites
shrub:8.- shrubs
finch:8.- finches
forgo:8.- foregoing forego foregone forgoing forgone
landslide:8.3 landslides
whack:8.- whacked whacking whacks
bog:8.- bogged bogs
gradient:8.- gradients
anecdote:8.- anecdotes
watershed:8.- watersheds
knuckle:8.- knuckles knuckled
tack:8.3 tacked tacks tacking
crescent:8.- crescents
disposable:8.- disposables
grievance:8.5 grievances
crusader:8.- crusaders
alias:8.- aliases aliasing
prioritize:8.- prioritized prioritizing prioritizes
oasis:8.- oases
tor:8.- tors
slug:8.- slugs slugging slugged
hind:8.- hinds
precursor:8.- precursors
quartet:8.- quartets
transcription:8.- transcriptions
metropolis:8.- metropolises
waffle:8.- waffles waffling
venom:8.- venoms
entrust:8.- entrusted entrusting
loft:8.- lofts lofted
nag:8.- nagging nags nagged
menace:8.5 menaced menaces
kettle:9.2 kettles
cameo:9.- cameos
wetland:9.2 wetlands
syllable:9.3 syllables
clarification:9.- clarifications
erection:9.- erections
dispense:9.4 dispensing dispensed dispenses
questionnaire:9.2 questionnaires
weekday:9.1 weekdays
infect:9.3 infecting infects
ratify:9.- ratified ratifying ratifies
attest:9.- attested attests attesting
pageant:9.- pageants
throttle:9.- throttling throttled throttles
malfunction:9.4 malfunctioning malfunctions malfunctioned
hydrate:9.- hydrated hydrating hydrates
convertible:9.- convertibles
din:9.- dinning
paralyze:9.2 paralyzed paralyzing paralyzes
berth:9.- berths berthing berthed
hush:9.3 hushed
abdominal:9.-
catastrophic:9.3
charcoal:9.-
cheesy:9.-
citrus:9.-
condolences:9.-
contagious:9.-
conveniently:9.3
electromagnetic:9.-
fascism:9.-
fearful:9.-
festive:9.2
improper:9.2
influx:9.-
needy:9.3
potassium:9.-
priceless:9.3
reflective:9.3
resilience:9.4
scissors:9.1
seaside:9.1
silently:9.1
tang:9.-
tolerant:9.3
tuberculosis:9.3
willingly:9.3
youthful:9.3
peril:9.- perils
checkpoint:9.3 checkpoints
souvenir:9.2 souvenirs
cheerleader:9.- cheerleaders
maverick:9.5 mavericks
hamburger:9.0 hamburgers
eject:9.- ejected ejecting ejects
incite:9.- inciting incited incites
primer:9.- primers
poise:9.4 poised
gunman:9.- gunmen
immerse:9.3 immersed immersing
subsidize:9.5 subsidized subsidizing subsidizes
buster:9.- busters
filler:9.- fillers
bodyguard:9.- bodyguards
blizzard:9.- blizzards
characterization:9.4 characterizations
fortify:9.- fortified fortifying
downgrade:9.- downgraded downgrading downgrades
hoax:9.- hoaxes
anarchist:9.- anarchists
cavalier:9.- cavaliers
wildfire:9.- wildfires
neutron:9.- neutrons
pluck:9.3 plucked plucking plucks
humiliation:9.3 humiliations
strangle:9.3 strangled strangling strangles
intuition:9.4 intuitions
optimum:9.- optima
vowel:9.2 vowels
canopy:9.- canopies
diva:9.- divas
livelihood:9.- livelihoods
proton:9.- protons
tsunami:9.- tsunamis
lettuce:9.2 lettuces
abort:9.- aborted aborting aborts
purchaser:9.- purchasers
iteration:9.- iterations
glorify:9.3 glorified glorifying glorifies
forfeit:9.4 forfeited forfeiting forfeits
ting:9.- tinged tings
goody:9.- goodies
subdue:9.- subdued subduing
mercenary:9.5 mercenaries
apprenticeship:9.4 apprenticeships
fluctuation:9.5 fluctuations
purport:9.- purported purporting purports
converge:9.- converged converging converges
hangover:9.- hangovers
affirmative:9.-
ambiguous:9.3
archaeology:9.-
brightness:9.-
bruins:9.-
cologne:9.-
combustion:9.5
comprehension:9.3
defective:9.-
fiery:9.-
handwriting:9.2
heartbreaking:9.3
hector:9.-
hicks:9.-
immensely:9.4
inauguration:9.-
incorrectly:9.-
indicative:9.-
inexpensive:9.1
intuitive:9.4
jolly:9.-
majestic:9.-
mastery:9.3
poisonous:9.2
riches:9.-
rosemary:9.-
sanitation:9.3
satisfactory:9.3
secrecy:9.-
shameful:9.2
swollen:9.2
unauthorized:9.3
unnamed:9.-
victorious:9.4
wary:9.4
windy:9.1
plow:9.- plowed plowing plows
deposition:9.- depositions
plural:9.1 plurals
aria:9.- arias
snapshot:9.- snapshots
tumour:9.3 tumours
pamphlet:9.- pamphlets
encyclopedia:9.2 encyclopedias
hesitation:9.3 hesitations
devour:9.- devoured devouring devours
adjective:9.1 adjectives
bookstore:9.0 bookstores
platoon:9.- platoons
diocese:9.- dioceses
blond:9.- blonds
condense:9.- condensed condensing condenses
teller:9.2 tellers
sandal:9.2 sandals
mermaid:9.- mermaids
shortcut:9.- shortcuts
cleric:9.- clerics
landowner:9.- landowners
interchange:9.- interchanges interchanged interchanging
designate:9.- designating designates
perennial:9.- perennials
fume:9.3 fumes fuming fumed
covert:9.- coverts
repayment:9.- repayments
snoop:9.- snooping snoops
dealership:9.- dealerships
hoard:9.- hoarding hoards hoarded
pebble:9.3 pebbles
cucumber:9.2 cucumbers
rodent:9.- rodents
volt:9.- volts
sneeze:9.2 sneezing sneezes sneezed
appendix:9.- appendices
hostel:9.2 hostels
wildcat:9.- wildcats
archaeologist:9.3 archaeologists
coastline:9.3 coastlines
invert:9.- inverted inverting inverts
persecute:9.4 persecuted persecuting
avocado:9.- avocados
normalize:9.- normalized normalizing normalizes
microscope:9.3 microscopes
fertilizer:9.- fertilizers
shun:9.- shunned shunning shuns
invader:9.- invaders
revamp:9.- revamped revamping revamps
shiver:9.2 shivering shivers shivered
pharmacist:9.3 pharmacists
photon:9.- photons
mantra:9.- mantras
statesman:9.3 statesmen
vacate:9.- vacated vacating
sawyer:9.- sawyers
residual:9.5 residuals
brat:9.- brats
synagogue:9.- synagogues
hurl:9.- hurling hurled hurls
abdomen:9.-
abducted:9.-
abruptly:9.3
antarctic:9.-
bedtime:9.-
belongings:9.3
calmly:9.3
captivity:9.-
chemotherapy:9.3
complementary:9.4
connectivity:9.-
culinary:9.-
demographics:9.-
discrete:9.-
eminent:9.5
encryption:9.-
furry:9.-
irrational:9.3
lithium:9.-
lucrative:9.3
managerial:9.-
mister:9.-
moderately:9.-
multimedia:9.-
oddly:9.-
ouch:9.-
outskirts:9.3
planetary:9.-
porcelain:9.-
psychiatry:9.-
pursuant:9.-
repetitive:9.-
rue:9.-
savvy:9.-
schizophrenia:9.-
seriousness:9.-
sup:9.-
superficial:9.4
sweaty:9.-
upstream:9.-
waterfront:9.4
witty:9.3
guerrilla:9.3 guerrillas
intruder:9.3 intruders
mop:9.- mopping mops mopped
repetition:9.3 repetitions
lunatic:9.- lunatics
mend:9.2 mending mended mends
dolly:9.- dollies
craze:9.- crazed
pathogen:9.- pathogens
surfer:9.- surfers
hump:9.- humping humps humped
downfall:9.3 downfalls
quake:9.2 quakes quaking
deviation:9.- deviations
taint:9.- tainted tainting taints
interruption:9.3 interruptions
anthology:9.5 anthologies
fir:9.- firs
eradicate:9.- eradicated eradicating
latch:9.- latched latches latching
viola:9.- violas
rationale:9.- rationales
artisan:9.- artisans
camper:9.- campers
tremble:9.2 trembling trembled trembles
taboo:9.- taboos
cobra:9.- cobras
blockbuster:9.4 blockbusters
psyche:9.4 psyched psyches
consolation:9.3 consolations
yearn:9.3 yearning yearns yearned yearnings
moderator:9.- moderators
motorway:9.1 motorways
redirect:9.- redirected redirecting redirects
obstruct:9.- obstructing obstructed obstructs
cram:9.- crammed cramming
adversary:9.4 adversaries
lite:9.- lites
pilgrimage:9.- pilgrimages
grapple:9.- grappling grappled grapples
roach:9.- roaches
diabetic:9.- diabetics
torrent:9.- torrents
heed:9.- heeded heeding
pronunciation:9.1 pronunciations
mandarin:9.- mandarins
bolster:9.- bolstered bolstering bolsters
arrogance:9.-
cloudy:9.0
colourful:9.1
compassionate:9.3
cumulative:9.-
desperation:9.3
detrimental:9.4
diarrhea:9.3
doctoral:9.-
fearless:9.-
fulfil:9.3
impatient:9.1
intricate:9.-
karate:9.-
longevity:9.-
lore:9.-
lush:9.3
luxurious:9.3
messiah:9.-
ministerial:9.-
mystical:9.-
odyssey:9.-
oneself:9.2
rampant:9.-
retaliation:9.-
sewage:9.-
slang:9.3
spirituality:9.-
titanium:9.-
turbulence:9.2
uneven:9.3
urgency:9.-
wonderfully:9.-
midterm:9.- midterms
rebate:9.- rebates
paramedic:9.3 paramedics
vie:9.- vying vied vies
aura:9.- auras
cupboard:9.1 cupboards
allude:9.5 alluded alluding alludes
shootout:9.- shootouts
encrypt:9.- encrypted encrypting encrypts
serpent:9.- serpents
brochure:9.3 brochures
slipper:9.- slippers
collaborator:9.4 collaborators
recharge:9.4 recharging recharged recharges
infuse:9.- infused infusing infuses
crib:9.- cribs
injunction:9.- injunctions
invoice:9.4 invoices invoicing invoiced
infringe:9.3 infringing infringed infringes
cohort:9.- cohorts
husky:9.- huskies
symmetry:9.- symmetries
chestnut:9.- chestnuts
lineage:9.- lineages
wand:9.- wands
converter:9.- converters
substitution:9.- substitutions
quilt:9.- quilted quilts quilting
restroom:9.- restrooms
spade:9.- spades
weir:9.- weirs
slur:9.- slurs slurred slurring
bandage:9.2 bandages bandaged bandaging
condemnation:9.- condemnations
chime:9.- chimes chiming chimed
subpoena:9.- subpoenas subpoenaed
dalton:9.- daltons
otter:9.4 otters
disposition:9.3 dispositions
backbone:9.- backbones
deflect:9.- deflected deflecting deflects
memorize:9.2 memorized memorizing
projector:9.- projectors
teaser:9.- teasers
nip:9.- nips nipped nipping
discrepancy:9.- discrepancies
integer:9.- integers
avalanche:9.- avalanches
wither:9.2 withers withered withering
ultrasound:9.- ultrasounds
illustrator:9.- illustrators
skim:9.3 skimming skimmed skims
spinner:9.- spinners
hopper:9.- hoppers
batsman:9.- batsmen
culprit:9.- culprits
chaplain:9.- chaplains
pouch:9.- pouches
jab:9.- jabs jabbing jabbed
procure:9.- procured procuring
clot:9.- clots clotting clotted
slum:9.- slums slumming
carbohydrate:9.- carbohydrates
inconsistency:9.- inconsistencies
goalie:9.- goalies
gorge:9.3 gorges gorging gorged
ledger:9.- ledgers
academia:9.-
accreditation:9.-
admittedly:9.3
aforementioned:9.-
algae:9.-
asbestos:9.-
avoidance:9.-
chassis:9.-
dealings:9.-
descriptive:9.3
empowerment:9.-
ethic:9.3
flair:9.-
hazel:9.-
homecoming:9.-
icy:9.3
invaluable:9.-
lax:9.-
lest:9.3
methane:9.-
nausea:9.-
neurological:9.-
overwhelmingly:9.-
pastoral:9.3
physiological:9.5
poultry:9.-
prominence:9.3
radically:9.3
reactive:9.-
restrictive:9.-
robotic:9.-
screenplay:9.4
seismic:9.5
sideways:9.-
striped:9.-
swiftly:9.-
uniquely:9.-
unrealistic:9.3
whereabouts:9.-
yummy:9.3
skater:9.- skaters
flashlight:9.- flashlights
sire:9.- sired sires
purify:9.2 purified purifying purifies
quarrel:9.3 quarrels quarreling quarreled quarrelling quarrelled
brighten:9.- brightened brightening brightens
elk:9.- elks
bong:9.- bongs
initiation:9.- initiations
leaflet:9.3 leaflets
grizzly:9.- grizzlies
relegate:9.5 relegated relegating
ballroom:9.- ballrooms
loathe:9.- loathing loathed loathes
refute:9.3 refuted refutes refuting
groan:9.- groans groaning groaned
haze:9.- hazing hazed
imitation:9.3 imitations
caretaker:9.- caretakers
rocker:9.- rockers
preschool:9.2 preschools
bilingual:9.2 bilinguals
rotor:9.- rotors
contingency:9.- contingencies
novice:9.- novices
recruiter:9.- recruiters
recap:9.- recaps recapping
succumb:9.5 succumbed succumbing succumbs
evict:9.- evicted evicting
maroon:9.- maroons marooned
entice:9.- enticing enticed entices
swat:9.- swatting swatted
resurrect:9.- resurrected resurrecting resurrects
snag:9.- snagged snags snagging
conspire:9.- conspired conspiring conspires
ligament:9.- ligaments
revere:9.4 revered
complicate:9.2 complicating complicates
err:9.- erred erring errs
surveyor:9.- surveyors
categorize:9.2 categorized categorizing categorizes
disarm:9.- disarmed disarming disarms
suffice:9.4 sufficed suffices
yank:9.- yanks yanked yanking
doorstep:9.- doorsteps
outpost:9.- outposts
auditorium:9.- auditoriums
solicit:9.5 soliciting solicited solicits
pianist:9.- pianists
homestead:9.5 homesteads
taunt:9.3 taunting taunts taunted
adobe:9.-
amenities:9.-
amused:9.1
asphalt:9.-
celestial:9.-
conversely:9.3
customary:9.4
distinctly:9.2
favourable:9.2
gunfire:9.-
impending:9.-
insignificant:9.-
knowledgeable:9.4
lingerie:9.-
marrow:9.-
marvelous:9.1
medicinal:9.-
mono:9.-
pediatric:9.-
playful:9.1
quirky:9.4
reformation:9.-
robotics:9.-
runoff:9.-
salsa:9.3
sentimental:9.4
simultaneous:9.3
spooky:9.-
stealth:9.-
suspense:9.-
syntax:9.-
tad:9.-
tandem:9.-
televised:9.-
tertiary:9.-
thyroid:9.-
timeless:9.3
unreliable:9.3
upbeat:9.-
usable:9.-
vanguard:9.-
vulgar:9.-
hippie:9.- hippies
plumber:9.3 plumbers
roadway:9.- roadways
climber:9.2 climbers
overrun:9.- overran overruns overrunning
meditate:9.2 meditating meditated meditates
workload:9.- workloads
repository:9.- repositories
lobe:9.- lobes
dangle:9.- dangling dangled dangles
hone:9.3 honed honing hones
bohemian:9.- bohemians
regression:9.- regressions
repression:9.3 repressions
outweigh:9.2 outweighed outweighs
rehearse:9.- rehearsing rehearsed
stalker:9.- stalkers
grime:9.- grimes
reload:9.- reloaded reloading reloads
wharf:9.- wharves
notation:9.- notations
anus:9.- ani
intestine:9.- intestines
taker:9.- takers
login:9.- logins
fabrication:9.5 fabrications
detachment:9.3 detachments
blister:9.4 blisters blistering blistered
brink:9.5 brinks
symbolize:9.- symbolizes symbolized symbolizing
birch:9.- birches
timetable:9.1 timetables
apprehend:9.5 apprehended apprehending
overhear:9.3 overheard overhearing overhears
convent:9.- convents
counterfeit:9.- counterfeiting counterfeits
puke:9.- puking puked pukes
cider:9.- ciders
lama:9.- lamas
outnumber:9.- outnumbered outnumbering
fret:9.- fretting frets fretted
scorpion:9.- scorpions
migraine:9.- migraines
nuisance:9.3 nuisances
foresee:9.3 foreseen foresaw foresees foreseeing
herring:9.- herrings
leash:9.3 leashes leashed
crouch:9.- crouching crouched crouches
caterpillar:9.- caterpillars
mesa:9.- mesas
finalize:9.- finalized finalizing
brood:9.5 brooding broods
propagate:9.- propagated propagating propagates
unravel:9.5 unraveling unraveled unravelling unravels unravelled
redefine:9.- redefined redefining redefines
ordain:9.5 ordained
confederation:9.- confederations
pendant:9.- pendants
orchid:9.3 orchids
attire:9.- attired
handcuff:9.- handcuffs handcuffed handcuffing
infer:9.3 inferred inferring infers
splinter:9.5 splinters splintered splintering
skyline:9.- skylines
burglary:9.3 burglaries
canary:9.- canaries
bouquet:9.4 bouquets
adrenaline:9.4
anarchy:9.-
ashore:9.-
civilized:9.-
denim:9.3
dew:9.-
dishonest:9.1
doubtful:9.3
engraved:9.-
enrichment:9.-
fauna:9.-
fidelity:9.-
finely:9.3
fluent:9.2
fore:9.-
forefront:9.-
freshwater:9.-
hateful:9.-
hepatitis:9.-
intensely:9.-
jeopardy:9.-
matte:9.-
mediocre:9.3
nicotine:9.-
outward:9.2
overrated:9.-
pep:9.-
piracy:9.3
rye:9.-
sensational:9.-
sexism:9.3
sneaky:9.-
starvation:9.3
systematically:9.-
truce:9.-
turmoil:9.4
tyranny:9.3
unfit:9.2
wonderland:9.-
annuity:9.- annuities
handgun:9.- handguns
duet:9.- duets
incarnation:9.- incarnations
oat:9.- oats
puncture:9.- punctured punctures puncturing
rendition:9.- renditions
endanger:9.2 endangering endangers
alto:9.- altos
garland:9.- garlands
constellation:9.- constellations
tart:9.- tarts
characterise:9.2 characterised characterises characterising
lagoon:9.- lagoons
omission:9.- omissions
proverb:9.2 proverbs
quantify:9.3 quantified quantifying quantifies
repel:9.4 repelled repelling repels
growl:9.- growling growls growled
cassette:9.1 cassettes
aperture:9.- apertures
tote:9.- totes toting
fanatic:9.4 fanatics
underline:9.0 underlined underlines underlining
estimation:9.4 estimations
degenerate:9.- degenerated degenerates degenerating
relapse:9.4 relapsed relapsing relapses
guise:9.- guises
intersect:9.- intersecting intersects intersected
expectancy:9.- expectancies
utilise:9.3 utilised utilising utilises
lotion:9.- lotions
sham:9.- shams
variance:9.- variances
peacock:9.4 peacocks
sentinel:9.- sentinels
antagonist:9.- antagonists
gutter:9.- gutters guttering
chatter:9.- chattering chatters
avenge:9.- avenged avenging
radiate:9.3 radiating radiated radiates
trolley:9.3 trolleys
bunk:9.- bunks
intrusion:9.3 intrusions
kicker:9.- kickers
obituary:9.3 obituaries
memorandum:9.- memoranda
shire:9.- shires
vortex:9.5 vortices
tyrant:9.3 tyrants
mow:9.- mowing mowed mown
fang:9.- fangs
abolition:9.-
accessibility:9.3
acquainted:9.-
aloud:9.2
angular:9.5
anterior:9.-
benign:9.4
brandy:9.-
brethren:9.-
cheeky:9.3
comparatively:9.-
cosmos:9.-
diligence:9.2
existent:9.-
getaway:9.3
glamour:9.-
incidentally:9.-
infinitely:9.-
influenza:9.3
instructional:9.-
introductory:9.-
ling:9.3
massively:9.-
mediation:9.5
modular:9.-
parenthood:9.-
persistence:9.3
postage:9.-
procedural:9.5
profoundly:9.4
relentless:9.-
ridiculously:9.-
sigma:9.-
speculative:9.4
submerged:9.-
trustworthy:9.2
vascular:9.-
wholesome:9.-
craftsman:9.3 craftsmen
payer:9.- payers
drawback:9.4 drawbacks
mover:9.3 movers
slayer:9.- slayers
checker:9.- checkers checkered
botanical:9.- botanicals
byte:9.- bytes
hornet:9.- hornets
thwart:9.- thwarted thwarting thwarts
rejoin:9.3 rejoined rejoining rejoins
playwright:9.3 playwrights
churn:9.4 churning churned churns
intellect:9.4 intellects
eddy:9.- eddies
accelerator:9.- accelerators
camouflage:9.- camouflaged
inlet:9.- inlets
mingle:9.4 mingled mingling mingles
pip:9.- pips pipped
grudge:9.- grudges grudging
informant:9.5 informants
rooster:9.- roosters
eel:9.- eels
harp:9.- harps harping
facade:9.- facades
trough:9.- troughs
arbor:9.- arbors
zebra:9.3 zebras
transcend:9.- transcends transcended transcending
foreclosure:9.- foreclosures
tinker:9.4 tinkering tinkered tinkers
checklist:9.- checklists
blueberry:9.- blueberries
claimant:9.- claimants
skier:9.- skiers
conjure:9.4 conjuring conjured conjures
shack:9.- shacks
skew:9.5 skewed skewing skews
trot:9.- trotting trotted trots
stipulate:9.5 stipulated stipulates stipulating
kayak:9.- kayaking kayaks
refurbish:9.4 refurbished refurbishing
ordeal:9.- ordeals
banter:9.- bantering
marketer:9.- marketers
fern:9.- ferns
beggar:9.- beggars
keynote:9.- keynotes
placebo:9.- placebos
interrogate:9.5 interrogated interrogating interrogates
tamper:9.- tampering tampered
hun:9.- huns
conglomerate:9.5 conglomerates
pew:9.- pews
hallmark:9.- hallmarks
brownie:9.- brownies
proclamation:9.- proclamations
exacerbate:9.- exacerbated exacerbating exacerbates
disclaimer:9.- disclaimers
malt:9.- malted malts malting
retrospective:9.5 retrospectives
adjoining:9.4
ancestry:9.-
avid:9.4
bland:9.-
bridal:9.-
broccoli:9.2
chilly:9.4
clueless:9.-
consciously:9.-
correlated:9.-
crappy:9.-
decency:9.-
glamorous:9.3
havoc:9.-
homophobic:9.-
humid:9.2
inexperienced:9.3
knowingly:9.3
legged:9.-
liberalism:9.-
milky:9.-
monumental:9.-
obedience:9.3
obligated:9.-
overdue:9.-
payable:9.-
picturesque:9.3
pivotal:9.-
preventive:9.3
profitability:9.5
pulmonary:9.-
resilient:9.4
synonymous:9.-
tedious:9.4
utilization:9.5
abuser:9.- abusers
trespass:9.- trespassing trespasses trespassed
revolver:9.- revolvers
abduction:9.- abductions
detainee:9.- detainees
prism:9.- prisms
vocalist:9.3 vocalists
disapprove:9.3 disapproved disapproving disapproves
coop:9.- cooped coops
horde:9.- hordes
caramel:9.- caramels
octopus:9.- octopuses
renounce:9.- renounced renouncing renounces
sapphire:9.- sapphires
saloon:9.4 saloons
configure:9.- configured configuring
retake:9.- retaken retaking retook retakes
broom:9.- brooms
acronym:9.- acronyms
dreamer:9.- dreamers
caucasian:9.- caucasians
kilo:9.1 kilos
kink:9.- kinks
covet:9.- coveted coveting covets
pinnacle:9.4 pinnacles
stylist:9.3 stylists
inhibition:9.- inhibitions
synthesize:9.- synthesized synthesizing synthesizes
socialize:9.3 socializing socialized
crumb:9.4 crumbs
errand:9.- errands
motorist:9.3 motorists
backfire:9.- backfired backfires backfiring
drape:9.- draped drapes draping
dab:9.- dabs dabbing dabbed
adhesive:9.- adhesives
dyke:9.- dykes
fender:9.- fenders
discern:9.- discerning discerned
rodeo:9.- rodeos
deacon:9.- deacons
commando:9.- commandos
misconception:9.3 misconceptions
gong:9.- gongs
jag:9.- jagged jags
bulge:9.- bulging bulges
powerhouse:9.- powerhouses
waltz:9.- waltzing waltzes waltzed
ledge:9.- ledges
werewolf:9.- werewolves
thrash:9.- thrashing thrashed
subcommittee:9.- subcommittees
crease:9.3 creases creased creasing
surrogate:9.- surrogates
astronomical:9.-
barley:9.3
catchy:9.3
ceremonial:9.-
choreography:9.5
concurrent:9.-
derrick:9.-
differentiation:9.-
dubious:9.-
eagerly:9.3
ecclesiastical:9.-
exhaustion:9.3
famously:9.-
folklore:9.-
galactic:9.-
glee:9.3
gravitational:9.5
hereditary:9.-
hiatus:9.-
horribly:9.-
horsepower:9.-
laundering:9.-
magnesium:9.-
mindful:9.-
musk:9.-
myriad:9.5
nasal:9.-
nautical:9.-
neatly:9.-
negativity:9.-
noteworthy:9.-
powerless:9.-
pragmatic:9.-
quasi:9.-
radiant:9.-
remorse:9.4
sanity:9.-
sears:9.-
showdown:9.-
supplemental:9.-
trance:9.-
unconditional:9.-
unforgettable:9.1
volatility:9.-
webcam:9.2
wen:9.-
soprano:9.- sopranos
midwife:9.4 midwives
mathematician:9.2 mathematicians
yearbook:9.- yearbooks
refill:9.- refills refilled refilling
burglar:9.2 burglars
pellet:9.- pellets
relish:9.- relished relishing relishes
compressor:9.- compressors
headlight:9.- headlights
assay:9.- assays assayed
cactus:9.- cacti
eviction:9.- evictions
coroner:9.- coroners
excite:9.- excites
minion:9.- minions
snowflake:9.- snowflakes
skid:9.- skids skidded skidding
conditioner:9.- conditioners
juggle:9.- juggling juggled juggles
barrister:9.- barristers
behead:9.- beheaded beheading
dun:9.- dunning duns
treatise:9.- treatises
impede:9.4 impeded impeding impedes
engraving:9.- engravings
goblin:9.- goblins
tendon:9.- tendons
footnote:9.3 footnotes
squid:9.- squids
visualize:9.- visualized visualizing
underdog:9.- underdogs
outage:9.- outages
wreath:9.- wreaths
slander:9.- slandered slandering slanders
potion:9.- potions
roadside:9.2 roadsides
enslave:9.- enslaved enslaving
superpower:9.- superpowers
bathtub:9.- bathtubs
extinguish:9.- extinguished extinguishing
consultancy:9.4 consultancies
overlay:9.5 overlaid overlays overlaying
visionary:9.- visionaries
dredge:9.- dredging dredged dredges
wick:9.- wicks wicking
gust:9.- gusts gusting
evaporate:9.- evaporated evaporates evaporating
rampage:9.- rampaging rampages
caregiver:9.- caregivers
loophole:9.- loopholes
admirer:9.- admirers
brute:9.- brutes
modem:9.2 modems
washer:9.- washers
dialog:9.2 dialogs
admirable:9.3
adventurous:9.3
anyhow:9.2
ballistic:9.-
charismatic:9.-
commencement:9.-
contradictory:9.3
corrosion:9.-
crossroads:9.2
dearly:9.3
defiance:9.-
ecstasy:9.2
eleventh:9.-
expiration:9.-
expressly:9.-
fascination:9.3
frontal:9.-
gravy:9.2
hysterical:9.5
innate:9.3
motivational:9.-
nightly:9.-
notwithstanding:9.4
paralysis:9.3
patiently:9.3
progressively:9.-
psych:9.-
righteousness:9.3
spinach:9.2
sublime:9.-
sweetness:9.-
teamwork:9.2
tequila:9.-
terrestrial:10.-
unnatural:10.3
unstoppable:10.3
upfront:10.-
urgently:10.3
virginity:10.-
adventurer:10.- adventurers
cafeteria:10.1 cafeterias
stifle:10.- stifling stifled stifles
steamer:10.- steamers
patio:10.- patios
grail:10.- grails
derail:10.- derailed derailing derails
recollection:10.3 recollections
cricketer:10.- cricketers
clam:10.3 clams
forage:10.- foraging foraged forages
simmer:10.- simmering simmered simmers
sprawl:10.4 sprawling sprawled
deduct:10.- deducted deducting
misfortune:10.3 misfortunes
fluctuate:10.5 fluctuating fluctuated fluctuates
acrylic:10.- acrylics
strut:10.- struts strutting strutted
cleanup:10.- cleanups
rainforest:10.2 rainforests
geologist:10.- geologists
silhouette:10.4 silhouettes silhouetted
repent:10.- repented repenting repents
brunch:10.- brunches
sturdy:10.- sturdier
hoist:10.5 hoisted hoisting hoists
projectile:10.- projectiles
oversize:10.3 oversized
barrow:10.- barrows
heave:10.- hove heaving heaved heaves
compiler:10.- compilers
lavish:10.- lavished
snort:10.- snorting snorted snorts
mastermind:10.- masterminded masterminds
folly:10.3 follies
toad:10.- toads
profess:10.4 professed professing professes
watcher:10.- watchers
sag:10.3 sagging sags sagged
parry:10.- parried
captivate:10.- captivating captivated captivates
boon:10.- boons
divinity:10.- divinities
amass:10.- amassed amassing
proprietor:10.- proprietors
impeach:10.- impeached impeaching
synonym:10.3 synonyms
hillside:10.- hillsides
misdemeanor:10.5 misdemeanors
fag:10.- fags
phosphate:10.- phosphates
junkie:10.- junkies
lobbyist:10.- lobbyists
staffer:10.- staffers
primate:10.- primates
abbot:10.- abbots
pinpoint:10.- pinpointed pinpointing pinpoints
reaffirm:10.- reaffirmed reaffirms reaffirming
yawn:10.3 yawning yawns yawned
cookbook:10.- cookbooks
sunflower:10.1 sunflowers
biodiversity:10.-
biomedical:10.-
breadth:10.-
centralized:10.5
concord:10.-
containment:10.-
dangerously:10.2
elusive:10.4
espionage:10.-
existential:10.-
experimentation:10.-
fanny:10.-
grumpy:10.-
immersion:10.-
inconvenient:10.2
intrinsic:10.5
irresistible:10.3
moderation:10.-
nano:10.3
nobility:10.3
onstage:10.2
ox:10.3
painfully:10.-
paranormal:10.-
politely:10.2
pollen:10.-
puberty:10.-
reggae:10.3
respectfully:10.-
thatcher:10.-
trendy:10.-
turbulent:10.3
unbearable:10.3
underage:10.2
unmarried:10.-
vaguely:10.-
padre:10.- padres
grunt:10.- grunts grunting grunted
repress:10.3 repressed repressing represses
delve:10.- delving delves delved
detonate:10.- detonated detonating detonates
healer:10.- healers
psychopath:10.- psychopaths
discord:10.- discords
radial:10.- radials
preface:10.- prefaced prefaces
trickle:10.- trickling trickled trickles
orphanage:10.- orphanages
payload:10.- payloads
orderly:10.2 orderlies
rink:10.- rinks
pundit:10.- pundits
shilling:10.- shillings
doodle:10.- doodles doodling
blender:10.- blenders
distrust:10.- distrusted distrusts
tablespoon:10.1 tablespoons
abound:10.4 abounds abounding abounded
mammoth:10.- mammoths
meddle:10.- meddling meddled
exclaim:10.3 exclaimed exclaims exclaiming
exemplify:10.- exemplified exemplifies exemplifying
ascent:10.- ascents
nylon:10.- nylons
winery:10.- wineries
goon:10.- goons
organiser:10.3 organisers
squirt:10.- squirting squirts squirted
scorch:10.- scorching scorched
eyewitness:10.- eyewitnesses
giraffe:10.2 giraffes
melon:10.1 melons
thump:10.2 thumping thumped thumps
mustache:10.3 mustaches
skyscraper:10.2 skyscrapers
darken:10.- darkened darkening darkens
godfather:10.- godfathers
disseminate:10.5 disseminated disseminating disseminates
elm:10.- elms
inclination:10.- inclinations
doughnut:10.- doughnuts
periodical:10.- periodicals
conjecture:10.5 conjectures conjectured
martian:10.- martians
sculpt:10.- sculpted sculpting sculpts
vaccinate:10.- vaccinated vaccinating
radiator:10.4 radiators
sculptor:10.- sculptors
kiwi:10.- kiwis
propeller:10.- propellers
appalling:10.4
baptized:10.-
bondage:10.-
boredom:10.2
bowman:10.-
brilliantly:10.3
concise:10.-
confinement:10.4
criterion:10.-
despicable:10.-
digestive:10.-
discriminatory:10.-
disruptive:10.-
endlessly:10.3
epilepsy:10.-
forcibly:10.-
globalization:10.-
graphical:10.-
groundbreaking:10.-
holiness:10.-
humiliating:10.3
immoral:10.3
inefficient:10.-
instrumentation:10.-
intolerance:10.-
ketchup:10.-
leukemia:10.-
manpower:10.-
masturbation:10.-
mitigation:10.-
obscene:10.-
onward:10.-
opium:10.-
ovarian:10.-
penal:10.-
plight:10.-
privy:10.-
propulsion:10.-
sesame:10.-
snowy:10.0
spectral:10.-
stormy:10.2
swine:10.-
symbolism:10.-
tangled:10.4
underworld:10.-
vertically:10.-
vigorous:10.3
wrongly:10.3
eyeball:10.- eyeballs
wiggle:10.- wiggles wiggling wiggled
diffuse:10.5 diffused diffusing diffuses
spar:10.- sparring spars sparred
tummy:10.- tummies
computation:10.- computations
landfill:10.- landfills
entrant:10.- entrants
brothel:10.- brothels
fireman:10.- firemen
blouse:10.- blouses
poach:10.- poaching poached
avert:10.- averted averting
domino:10.- dominoes dominos
brunette:10.- brunettes
drinker:10.- drinkers
farmhouse:10.- farmhouses
spaceship:10.1 spaceships
jug:10.2 jugs
teaspoon:10.3 teaspoons
alligator:10.- alligators
hoe:10.- hoes hoeing
overpower:10.- overpowered overpowering overpowers
affidavit:10.- affidavits
babysit:10.2 babysitting babysat
elongate:10.4 elongated
rework:10.- reworked reworking
prune:10.- pruning prunes pruned
lipid:10.- lipids
mediator:10.- mediators
excavate:10.- excavated excavating
sensibility:10.- sensibilities
enamel:10.- enameled enamelled enamels
dirk:10.- dirks
competency:10.- competencies
bungalow:10.- bungalows
solidify:10.- solidified solidifying solidifies
apron:10.0 aprons
linebacker:10.- linebackers
toothbrush:10.1 toothbrushes
fleece:10.- fleeced fleecing fleeces
nudge:10.- nudged nudging nudges
petite:10.- petites
coarse:10.3 coarser
embarrass:10.2 embarrasses
expulsion:10.- expulsions
alcoholism:10.3
astounding:10.-
atheism:10.-
audible:10.-
bitterness:10.-
blatant:10.-
candid:10.4
cervical:10.-
cinderella:10.-
competitiveness:10.-
confidentiality:10.-
coronation:10.-
counselling:10.2
cunning:10.-
depleted:10.-
digitally:10.-
dorsal:10.-
durability:10.-
empress:10.-
festivities:10.-
genital:10.-
greasy:10.-
hideous:10.-
homepage:10.-
imaginative:10.-
imperfect:10.-
implicit:10.-
insensitive:10.4
keystone:10.-
kudos:10.-
lieu:10.-
liquidity:10.-
mayhem:10.-
mistakenly:10.-
nostalgic:10.5
oppressive:10.-
patronage:10.-
qualitative:10.5
recognizable:10.4
reconnaissance:10.-
reluctantly:10.4
scientifically:10.3
secretariat:10.-
shaky:10.3
shortcomings:10.-
statistic:10.-
stature:10.-
stout:10.-
strategically:10.-
tentative:10.-
topical:10.-
uneasy:10.1
spore:10.- spores
prod:10.- prodding prodded prods
tributary:10.- tributaries
coo:10.- coos cooing
oust:10.- ousted ousting
nay:10.- nays
irritation:10.3 irritations
abnormality:10.- abnormalities
picket:10.- pickets picketing picketed
redo:10.3 redone redoing redid
clinician:10.- clinicians
solder:10.- soldering soldered solders
repertoire:10.3 repertoires
bender:10.- benders
commune:10.- communes communing
civilisation:10.2 civilisations
regenerate:10.- regenerating regenerated regenerates
ether:10.- ethers
ascertain:10.- ascertained ascertaining
discontent:10.- discontented discontents
elicit:10.- elicited eliciting elicits
hem:10.- hemmed hemming hems
orchestrate:10.- orchestrated orchestrating
saver:10.- savers
continuum:10.- continua
generalization:10.3 generalizations
horseman:10.- horsemen
registrar:10.- registrars
harmonic:10.- harmonics
evergreen:10.- evergreens
binder:10.- binders
counsellor:10.- counsellors
hamster:10.- hamsters
whim:10.- whims
windshield:10.3 windshields
decode:10.- decoding decoded
doctorate:10.- doctorates
shipyard:10.- shipyards
canine:10.- canines
ferment:10.- fermented fermenting ferments
bullock:10.- bullocks
cheater:10.- cheaters
transistor:10.3 transistors
vulture:10.- vultures
magnify:10.3 magnifying magnified magnifies
besiege:10.5 besieged besieging
spreadsheet:10.3 spreadsheets
kilogram:10.1 kilograms
marlin:10.- marlins
tester:10.- testers
gambler:10.- gamblers
cornerstone:10.3 cornerstones
ramble:10.- rambling rambles rambled
wane:10.5 waning waned wanes
collage:10.- collages
supremacist:10.- supremacists
shroud:10.- shrouded shrouds
heterosexual:10.- heterosexuals
flicker:10.4 flickering flickered flickers
acquitted:10.-
admiralty:10.-
artificially:10.3
blindness:10.3
brightly:10.2
cardio:10.-
ceramics:10.-
clumsy:10.3
daft:10.3
deprivation:10.4
duly:10.-
dusk:10.-
enchanted:10.-
environmentally:10.3
episcopal:10.-
everlasting:10.3
feasibility:10.-
federally:10.-
flavored:10.-
frenzy:10.-
fulfillment:10.-
hospitalized:10.-
inadvertently:10.-
indifferent:10.3
insistence:10.-
invariably:10.3
invincible:10.-
jubilee:10.-
kinetic:10.5
lam:10.-
lavender:10.-
lemonade:10.1
mania:10.-
medically:10.-
mythical:10.-
outset:10.4
preferable:10.3
preparatory:10.-
provocative:10.4
purposely:10.-
redevelopment:10.-
rematch:10.-
renal:10.-
roe:10.-
rubble:10.3
sectional:10.-
soluble:10.-
undocumented:10.-
vaginal:10.-
viability:10.-
wrought:10.-
amaze:10.3 amazes
rouse:10.- rousing roused rouses
scour:10.- scouring scoured scours
corona:10.3 coronas
tonic:10.- tonics
torso:10.- torsos
ravage:10.3 ravaged ravages ravaging
suffocate:10.- suffocating suffocated suffocates
clutter:10.4 cluttered cluttering
replication:10.- replications
fray:10.- frayed fraying
relive:10.- reliving relived relives
cockroach:10.- cockroaches
accrue:10.5 accrued accruing accrues
tenor:10.- tenors
retract:10.- retracted retracting retracts
stutter:10.- stuttering stutters stuttered
relinquish:10.4 relinquished relinquishing
dissipate:10.- dissipated dissipates dissipating
genie:10.- genies
dismay:10.4 dismayed
elector:10.- electors
swoop:10.- swooped swooping swoops
neutralize:10.4 neutralized neutralizing neutralizes
accomplice:10.- accomplices
isotope:10.- isotopes
retina:10.3 retinas
blacklist:10.- blacklisted blacklisting blacklists
handshake:10.2 handshakes
laborer:10.3 laborers
directorate:10.- directorates
molest:10.- molested molesting
grinder:10.- grinders
miscarriage:10.- miscarriages
ambiguity:10.3 ambiguities
barricade:10.- barricades barricaded
watermelon:10.- watermelons
hanger:10.- hangers
panorama:10.4 panoramas
comma:10.2 commas
chariot:10.2 chariots
demonstrator:10.- demonstrators
adjourn:10.- adjourned
racket:10.1 rackets
backer:10.- backers
peso:10.- pesos
reformer:10.- reformers
morphology:10.- morphologies
rarity:10.4 rarities
iceberg:10.- icebergs
maxim:10.- maxims
spruce:10.- spruced sprucing
raccoon:10.- raccoons
bard:10.- bards
burrito:10.- burritos
publicize:10.3 publicized publicizing
interconnect:10.- interconnected interconnecting interconnects
afro:10.-
ancestral:10.-
apocalyptic:10.-
aqua:10.4
aspen:10.-
autistic:10.-
bleak:10.-
bogus:10.5
chlorine:10.-
chubby:10.-
clement:10.-
collusion:10.-
contractual:10.5
correctional:10.-
creamy:10.4
deterioration:10.-
disbelief:10.-
discreet:10.-
dizzy:10.1
expressive:10.3
glossy:10.-
homelessness:10.-
horrendous:10.-
illegitimate:10.-
illicit:10.-
incompetence:10.-
insomnia:10.-
karaoke:10.3
linguistics:10.-
logically:10.-
lyrical:10.5
mead:10.-
mildly:10.-
miraculous:10.-
mundane:10.-
nutshell:10.3
obsessive:10.3
overboard:10.3
posterior:10.-
proficiency:10.-
protestors:10.-
psychotic:10.-
relegation:10.-
soaking:10.3
stale:10.-
sterile:10.-
stringent:10.5
sulfur:10.3
unjust:10.-
upbringing:10.3
hallucination:10.- hallucinations
clubhouse:10.- clubhouses
overshadow:10.3 overshadowed overshadowing overshadows
parlor:10.- parlors
jock:10.- jocks
snore:10.3 snoring snores
spew:10.- spewing spewed spews
plunder:10.- plundered plundering
dole:10.- doling doled doles
ply:10.- plying plies plied
realtor:10.- realtors
collectible:10.- collectibles
plough:10.- ploughed ploughing ploughs
kickoff:10.- kickoffs
impart:10.- imparted imparting imparts
manifold:10.- manifolds
collier:10.- colliers
meridian:10.- meridians
accession:10.- accessions
brokerage:10.- brokerages
necessitate:10.- necessitated necessitates necessitating
barrage:10.- barrages
blower:10.- blowers
bonfire:10.- bonfires
mitt:10.- mitts
prerequisite:10.- prerequisites
silicone:10.- silicones
hospice:10.3 hospices
concur:10.4 concurred concurring concurs
pelican:10.- pelicans
turnaround:10.- turnarounds
thaw:10.- thawed thawing thaws
viper:10.- vipers
misplace:10.4 misplaced
elective:10.3 electives
pharaoh:10.- pharaohs
distill:10.5 distilled distilling
wail:10.- wailing wails wailed
stockpile:10.3 stockpiling stockpiles stockpiled
puddle:10.- puddles
scaffold:10.- scaffolding scaffolds
recapture:10.- recaptured recapturing
underscore:10.- underscores underscored underscoring
buzzer:10.4 buzzers
deliberation:10.- deliberations
anchorage:10.3
annexation:10.-
bigotry:10.-
biotechnology:10.3
chiefly:10.-
childbirth:10.-
compliant:10.4
conservatism:10.-
cowardly:10.3
densely:10.3
devoid:10.-
elegance:10.3
englishman:10.2
extraordinarily:10.3
footwear:10.-
handicapped:10.1
headquartered:10.-
helium:10.-
hemp:10.3
inverse:10.-
midland:10.-
miscellaneous:10.-
misguided:10.-
ozone:10.3
paranoia:10.-
plurality:10.-
prehistoric:10.3
reluctance:10.-
solitude:10.5
standby:10.3
therein:10.-
triangular:10.-
truthful:10.3
ubiquitous:10.-
unbelievably:10.-
unconventional:10.4
unnecessarily:10.-
unnoticed:10.-
untouched:10.-
voodoo:10.-
witchcraft:10.-
flutter:10.3 fluttering fluttered flutters
reimbursement:10.- reimbursements
hardwood:10.- hardwoods
utopia:10.- utopias
transient:10.3 transients
fasten:10.2 fastened fastening
dresser:10.- dressers
shortlist:10.4 shortlisted
syringe:10.- syringes
sinus:10.- sinuses
margarita:10.- margaritas
ailment:10.- ailments
insertion:10.- insertions
encore:10.- encores
jog:10.2 jogged jogs
truss:10.- trusses trussed
modernize:10.3 modernized modernizing
bazaar:10.- bazaars
approximation:10.- approximations
gladiator:10.- gladiators
deviate:10.- deviated deviates deviating
assimilate:10.5 assimilated assimilating
spook:10.- spooked spooks spooking
slant:10.- slanted slanting slants
slider:10.- sliders
ingest:10.- ingested ingesting
imperfection:10.- imperfections
gritty:10.- grittier
dwindle:10.- dwindling dwindled dwindles
spout:10.- spouting spouts spouted
vicar:10.- vicars
reappear:10.- reappeared reappears reappearing
chloride:10.- chlorides
monologue:10.- monologues
locus:10.- loci loca
meteorite:10.- meteorites
bagel:10.- bagels
bigot:10.- bigots
slime:10.- slimes
monsieur:10.- messieurs
bop:10.- bops bopping
subtract:10.3 subtracting subtracted subtracts
blunder:10.- blunders blundering blundered
lattice:10.- lattices
earner:10.- earners
adultery:10.-
agile:10.5
anonymously:10.-
austerity:10.5
awfully:10.-
battered:10.4
cad:10.-
candidacy:10.-
collegiate:10.-
commonplace:10.-
confidently:10.3
constrained:10.5
coronary:10.-
dormant:10.-
endowed:10.-
evasion:10.-
filth:10.-
foliage:10.-
fortnight:10.2
goo:10.-
heartbroken:10.-
hesitant:10.-
hypertension:10.-
immortality:10.3
indefinite:10.4
insightful:10.4
irrespective:10.-
mindfulness:10.-
momma:10.-
monstrous:10.-
natal:10.-
ordination:10.-
parity:10.-
persuasive:10.2
populous:10.-
postwar:10.-
proactive:10.-
prominently:10.-
prudent:10.-
reliant:10.-
reputable:10.-
solemn:10.-
spacious:10.4
substantive:10.-
tremendously:10.3
unpublished:10.-
untrue:10.-
verbally:10.3
vitality:10.4
zodiac:10.-
napkin:10.1 napkins
commodore:10.- commodores
thicken:10.- thickened thickening thickens
carbonate:10.- carbonated carbonates
lifespan:10.- lifespans
rectify:10.- rectified rectifying
dribble:10.5 dribbling dribbles dribbled
cooker:10.1 cookers
magnum:10.- magnums
adversity:10.3 adversities
abstraction:10.4 abstractions
reinvent:10.- reinventing reinvented reinvents
prefix:10.2 prefixes prefixed
lefty:10.- lefties
tabloid:10.3 tabloids
inscribe:10.2 inscribed
estrogen:10.- estrogens
patriarch:10.- patriarchs
scold:10.2 scolded scolding scolds
beak:10.3 beaks
boar:10.- boars
latte:10.- lattes
gall:10.2 galling galls
genealogy:10.- genealogies
heresy:10.- heresies
instill:10.3 instilled instilling instills
mumble:10.3 mumbling mumbled mumbles
temperament:10.4 temperaments
curfew:10.- curfews
infuriate:10.- infuriating infuriated infuriates
chopper:10.- choppers
shudder:10.- shudders shuddering shuddered
navigator:10.- navigators
wilt:10.- wilted wilting wilts
underpin:10.- underpinning underpinnings underpinned underpins
roundabout:10.1 roundabouts
redundancy:10.5 redundancies
overheat:10.- overheating overheated
hostess:10.4 hostesses
synopsis:10.4 synopses
legality:10.- legalities
vertex:10.- vertices
deactivate:10.- deactivated deactivating deactivates
reimburse:10.- reimbursed reimbursing reimburses
attribution:10.- attributions
biopsy:10.- biopsies
sabre:10.- sabres
revel:10.- revels reveling reveled revelled revelling
farmland:10.2 farmlands
illumination:10.- illuminations
allot:10.5 allotted
forearm:10.- forearms
recital:10.- recitals
hearty:10.2 heartiest
regimen:10.- regimens
douche:10.- douches
bonnet:10.- bonnets
loyalist:10.- loyalists
cull:10.5 culling culled culls
centimeter:10.1 centimeters
pedestal:10.5 pedestals
condone:10.5 condoned condoning condones
clover:10.- clovers
shaker:10.- shakers
trample:10.3 trampled trampling tramples
electrician:10.3 electricians
drool:10.- drooling drools drooled
plume:10.5 plumes plumed
snipe:10.- sniping snipes sniped
abandonment:10.-
abyss:10.-
amir:10.-
arithmetic:10.2
arson:10.-
authoritative:10.3
barren:10.3
basal:10.-
bourgeois:10.-
bribery:10.4
bureaucratic:10.4
childcare:10.-
chronological:10.2
cleavage:10.-
daunting:10.4
diffusion:10.-
entrepreneurial:10.-
etiquette:10.-
extravagant:10.-
familiarity:10.-
fetal:10.-
heartfelt:10.-
incorporation:10.-
joyful:10.-
lacrosse:10.-
latex:10.-
legalization:10.-
localized:10.-
marvellous:10.1
meh:10.-
ominous:10.-
openness:10.-
papal:10.-
playable:10.-
posh:10.3
principally:10.4
professionalism:10.4
rebirth:10.-
reliably:10.-
semantic:10.-
sherry:10.-
skepticism:10.-
sly:10.-
strife:10.-
thrift:10.-
uterus:10.-
diagonal:10.- diagonals
forsake:10.- forsaken forsaking
starch:10.- starches starched
zipper:10.- zippers zippered
unpack:10.2 unpacking unpacked
treble:10.- trebled trebles
undesirable:10.- undesirables
anthropologist:10.4 anthropologists
dweller:10.- dwellers
depose:10.- deposed deposing
meek:10.- meeker
stoop:10.- stoops stooped stooping
mutter:10.3 muttering muttered mutters
countryman:10.3 countrymen
pricey:10.- pricier
combatant:10.- combatants
lineman:10.- linemen
treadmill:10.- treadmills
crucify:10.- crucified crucifying
incense:10.3 incensed
sufferer:10.- sufferers
bridesmaid:10.- bridesmaids
dissident:10.3 dissidents
planter:10.- planters
smother:10.- smothered smothering smothers
curtail:10.- curtailed curtailing
threesome:10.- threesomes
bastion:10.- bastions
pant:10.- panting
visitation:10.- visitations
squire:10.- squires
emigrate:10.- emigrated emigrating
capacitor:10.- capacitors
marshmallow:10.- marshmallows
abbreviation:10.- abbreviations
doggy:10.- doggies
caricature:10.- caricatures caricatured
palate:10.5 palates
finder:10.- finders
eyelid:10.3 eyelids
snippet:10.5 snippets
bombard:10.3 bombarded bombarding
illiterate:10.- illiterates
rearrange:10.2 rearranged rearranging
devolve:10.- devolved devolving devolves
infusion:10.- infusions
fudge:10.- fudging fudged
allure:10.- alluring
disband:10.- disbanded disbanding
burr:10.- burrs
pedigree:10.- pedigrees
likeness:10.2 likenesses
leach:10.- leaching leached
disintegrate:10.- disintegrated disintegrating disintegrates
blight:10.5 blighted blights
sled:10.- sledding sleds
antigen:10.- antigens
airfield:10.- airfields
orb:10.- orbs
seaman:10.- seamen
tot:10.- tots
millimeter:10.3 millimeters
aft:10.-
anesthesia:10.-
anonymity:10.5
barefoot:10.-
brilliance:10.-
broth:10.-
centenary:10.-
clinically:10.-
cocky:10.-
correctness:10.3
dentistry:10.-
edgy:10.-
enormously:10.4
espresso:10.-
freaky:10.-
futile:10.-
glacial:10.-
gloomy:10.3
graceful:10.2
heartbreak:10.-
horseback:10.-
interdisciplinary:10.-
intermittent:10.-
intimidation:10.-
melancholy:10.5
meteorological:10.5
misty:10.2
multicultural:10.-
negligible:10.4
nudity:10.-
obligatory:10.-
oceanic:10.-
oxidation:10.-
pervasive:10.5
pinky:10.-
predatory:10.-
punitive:10.5
reborn:10.-
reddish:10.-
repercussions:10.-
rhythmic:10.3
roulette:10.-
satin:10.-
segregated:10.-
semantics:10.-
shameless:10.-
skeletal:10.-
spherical:10.-
stamina:10.4
stimuli:10.4
subconscious:10.2
troublesome:10.3
twain:10.-
vigorously:10.3
visibly:10.3
annoyance:10.2 annoyances
screech:10.- screeching screeches screeched
partake:10.- partaking partook
gleam:10.3 gleaming gleams gleamed
pollutant:10.2 pollutants
buggy:10.- buggies
analogue:10.- analogues
conduit:10.5 conduits
hiss:10.- hissing hissed hisses
remand:10.- remanded
reschedule:10.- rescheduled rescheduling
murmur:10.3 murmurs murmuring murmured
psychedelic:10.- psychedelics
snare:10.- snares snared
mailbox:10.2 mailboxes
befriend:10.- befriended befriending befriends
toaster:10.- toasters
reaper:10.- reapers
sportsman:10.- sportsmen
bombardment:10.- bombardments
etch:10.5 etched
strategist:10.- strategists
tortoise:10.- tortoises
crackdown:10.- crackdowns
intermediary:10.5 intermediaries
labourer:10.3 labourers
felon:10.- felons
unearth:10.- unearthed unearthing unearths
inference:10.3 inferences
overreact:10.- overreacting overreacted
monograph:10.- monographs
outburst:10.- outbursts
mane:10.- manes
takeoff:10.2 takeoffs
laud:10.5 lauded lauds lauding
synergy:10.- synergies
devotee:10.4 devotees
sacrament:10.- sacraments
tulip:10.3 tulips
nestle:10.- nestled nestling nestlings
abrupt:10.-
antics:10.4
astrology:10.-
biographical:10.-
botany:10.3
comedic:10.-
defamation:10.-
directional:10.-
ditto:10.-
divergent:10.4
downright:10.-
dues:10.-
elemental:10.3
exemplary:10.-
expansive:10.-
fife:10.-
hysteria:10.5
impartial:10.3
imperialism:10.-
incremental:10.-
infancy:10.-
jogging:10.2
jumbo:10.-
manageable:10.-
manslaughter:10.-
mountainous:10.-
obnoxious:11.-
plainly:11.-
retribution:11.-
rhetorical:11.5
rightful:11.-
semen:11.-
suffrage:11.-
uphill:11.-
variability:11.-
raisin:11.- raisins
foundry:11.- foundries
subside:11.3 subsided subsides subsiding
birdie:11.- birdies
huddle:11.5 huddled huddling
renegade:11.- renegades
wag:11.- wagging wags wagged
coupe:11.- coupes
separatist:11.- separatists
twig:11.- twigs
unplug:11.4 unplugged unplugging
swimsuit:11.1 swimsuits
ode:11.- odes
orgy:11.- orgies
persuasion:11.3 persuasions
mellow:11.- mellowed
fable:11.- fables
chandelier:11.- chandeliers
clothe:11.- clothed
estuary:11.- estuaries
stoner:11.- stoners
dashboard:11.- dashboards
monsoon:11.- monsoons
montage:11.- montages
voyager:11.- voyagers
syllabus:11.- syllabi
officiate:11.- officiating officiated
calibrate:11.- calibrated calibrating
gibbon:11.- gibbons
rectangle:11.- rectangles
tapestry:11.- tapestries
shipper:11.- shippers
harrow:11.3 harrowing
deli:11.- delis
fiesta:11.- fiestas
sleek:11.- sleeker
embargo:11.- embargoes embargoed
jackass:11.- jackasses
rebuke:11.5 rebuked rebukes rebuking
acknowledgement:11.2 acknowledgements
commemoration:11.- commemorations
reconnect:11.- reconnected reconnecting
keel:11.- keeled keeling keels
writ:11.- writs
crochet:11.- crocheted crocheting
nourish:11.3 nourished nourishing nourishes
aromatic:11.- aromatics
dyer:11.- dyers
parkway:11.- parkways
calibration:11.- calibrations
gallop:11.- galloping galloped gallops
mite:11.- mites
bellow:11.3 bellows bellowing bellowed
leech:11.- leeches leeching
visualization:11.- visualizations
affirmation:11.- affirmations
shoreline:11.- shorelines
affluent:11.-
anguish:11.3
annals:11.-
antitrust:11.-
arid:11.-
bipartisan:11.-
birthplace:11.3
buildup:11.-
butch:11.-
cobalt:11.-
colossal:11.-
crispy:11.-
decidedly:11.-
depreciation:11.-
eclectic:11.4
ecstatic:11.3
endemic:11.-
fluorescent:11.-
futuristic:11.-
haste:11.3
identifiable:11.-
immaculate:11.-
infested:11.-
interpersonal:11.3
interracial:11.-
inward:11.-
kinky:11.-
longitudinal:11.-
masculinity:11.-
microscopic:11.3
midday:11.1
morphine:11.-
motherhood:11.-
murderous:11.-
nirvana:11.-
nonstop:11.-
notoriously:11.5
oatmeal:11.-
opaque:11.5
ordnance:11.-
pelvic:11.-
percussion:11.-
porous:11.-
predictive:11.3
racially:11.-
rustic:11.-
sanitary:11.3
saturation:11.-
scarcity:11.-
sizable:11.-
spartan:11.4
tiring:11.2
toothpaste:11.2
triumphant:11.-
unborn:11.-
undisclosed:11.-
unheard:11.2
vending:11.-
welch:11.-
wretched:11.-
rehabilitate:11.- rehabilitated rehabilitating
liken:11.- likened likens likening
contraceptive:11.- contraceptives
cameraman:11.- cameramen
synchronize:11.- synchronized synchronizing
carver:11.- carvers
deterrent:11.5 deterrents
typewriter:11.- typewriters
tong:11.- tongs
digger:11.- diggers
selector:11.- selectors
brim:11.5 brimming brimmed brims
junta:11.- juntas
laminate:11.- laminated laminates laminating
fingertip:11.- fingertips
adept:11.5 adepts
carton:11.2 cartons
gimmick:11.- gimmicks
veterinarian:11.- veterinarians
rector:11.- rectors
paraphrase:11.- paraphrasing paraphrased paraphrases
specialization:11.- specializations
jeopardize:11.3 jeopardizing jeopardized jeopardizes
videotape:11.- videotaped videotapes videotaping
bookmark:11.3 bookmarks bookmarked bookmarking
ovary:11.- ovaries
snuggle:11.- snuggled snuggling snuggles
meatball:11.- meatballs
transcribe:11.- transcribed transcribing
handout:11.3 handouts
theologian:11.- theologians
saviour:11.- saviours
muzzle:11.- muzzled muzzles
manoeuvre:11.4 manoeuvres manoeuvring manoeuvred
synod:11.- synods
dissect:11.4 dissected dissecting dissects
lorry:11.2 lorries
superstition:11.2 superstitions
highness:11.- highnesses
expedite:11.4 expedited expediting
outpatient:11.3 outpatients
midget:11.- midgets
recede:11.- receding receded recedes
hangar:11.- hangars
pastel:11.- pastels
minimise:11.2 minimising minimised minimises
tantrum:11.4 tantrums
lofty:11.- loftier
nozzle:11.- nozzles
lengthen:11.3 lengthened lengthening lengthens
antidepressant:11.- antidepressants
wrapper:11.- wrappers
ulcer:11.- ulcers
spearhead:11.- spearheaded spearheading spearheads
invalidate:11.- invalidated invalidating invalidates
cede:11.- ceded ceding cedes
disdain:11.4 disdained
prosthetic:11.- prosthetics
adolescence:11.-
ammonia:11.3
analogous:11.-
archaic:11.-
biochemistry:11.2
centennial:11.-
colonization:11.-
cosmopolitan:11.-
deductible:11.-
duff:11.-
equitable:11.-
felicity:11.-
feudal:11.-
fodder:11.-
gourmet:11.4
handheld:11.-
hefty:11.-
herbal:11.-
idiotic:11.-
incarceration:11.-
incest:11.-
legitimately:11.-
magically:11.-
materially:11.-
mischief:11.2
modernization:11.3
noticeably:11.-
occupancy:11.-
oncology:11.-
pathological:11.-
pertinent:11.4
plentiful:11.-
realty:11.-
rebellious:11.3
satirical:11.-
sensual:11.-
sparse:11.-
suction:11.-
supplementary:11.-
topless:11.-
unattractive:11.3
unbeaten:11.-
understatement:11.-
unfairly:11.2
unification:11.-
wastewater:11.-
weaponry:11.-
bower:11.- bowers
beet:11.- beets
topple:11.5 toppled toppling topples
veer:11.- veered veering veers
inversion:11.- inversions
jingle:11.- jingles jingling
compost:11.- composting composted
negotiator:11.- negotiators
retaliate:11.- retaliated retaliating retaliates
ante:11.- antes
trope:11.- tropes
brainwash:11.4 brainwashed
stallion:11.- stallions
corroborate:11.- corroborated corroborating corroborates
coerce:11.- coerced coercing
goth:11.- goths
enclave:11.- enclaves
quadrant:11.- quadrants
finisher:11.- finishers
hedgehog:11.4 hedgehogs
payoff:11.- payoffs
mince:11.- minced mincing
decipher:11.- deciphering deciphered
shaman:11.- shamans
abstain:11.- abstained abstaining
exaggeration:11.3 exaggerations
plummet:11.4 plummeted plummeting plummets
deb:11.- debs
quirk:11.4 quirks
formality:11.4 formalities
narration:11.- narrations
condominium:11.- condominiums
vial:11.- vials
nitrate:11.- nitrates
martini:11.- martinis
farce:11.4 farces
piggy:11.- piggies
thumbnail:11.- thumbnails
urn:11.- urns
pallet:11.3 pallets
reorganization:11.- reorganizations
penthouse:11.- penthouses
decimal:11.- decimals
stratum:11.- strata
dupe:11.- duped dupes duping
raffle:11.- raffles
scammer:11.- scammers
conveyor:11.- conveyors
cheetah:11.- cheetahs
afar:11.-
affectionate:11.3
agitated:11.-
authentication:11.-
azure:11.-
bedside:11.2
catfish:11.-
clerical:11.3
colonists:11.-
complimentary:11.4
conspicuous:11.-
continual:11.2
degrading:11.4
exceedingly:11.-
excessively:11.-
fiercely:11.4
geographically:11.-
goggles:11.-
grammatical:11.-
graphite:11.-
herpes:11.-
impoverished:11.4
improperly:11.3
ingenious:11.4
inquisition:11.-
marxism:11.-
masonry:11.-
mechanically:11.-
oily:11.2
ostensibly:11.5
outspoken:11.-
phony:11.-
pleasantly:11.2
prowess:11.-
psychologically:11.3
saliva:11.-
senseless:11.-
seventeenth:11.-
taxable:11.-
unavoidable:11.-
unilateral:11.-
westward:11.2
rancher:11.- ranchers
dishwasher:11.2 dishwashers
maniac:11.- maniacs
negate:11.- negated negates negating
conservatory:11.4 conservatories
housekeeper:11.3 housekeepers
increment:11.- increments
tenet:11.- tenets
platter:11.- platters
sprite:11.- sprites
energize:11.- energized energizing energizes
shipwreck:11.3 shipwrecked shipwrecks
adjunct:11.- adjuncts
conqueror:11.- conquerors
fallacy:11.5 fallacies
philanthropy:11.5 philanthropies
pensioner:11.- pensioners
hydrocarbon:11.- hydrocarbons
firewall:11.4 firewalls
insurgency:11.- insurgencies
skirmish:11.- skirmishes skirmishing
lifeboat:11.- lifeboats
vertebra:11.- vertebrae
windmill:11.- windmills
soybean:11.3 soybeans
pamper:11.- pampered pampering pampers
daredevil:11.- daredevils
amplitude:11.- amplitudes
prelude:11.- preludes
labyrinth:11.- labyrinths
bureaucrat:11.- bureaucrats
hookup:11.- hookups
triad:11.- triads
blacksmith:11.- blacksmiths
excise:11.- excised
sorority:11.- sororities
outperform:11.- outperformed outperforming outperforms
snowball:11.3 snowballs snowballed snowballing
tingle:11.- tingling tingles
instigate:11.- instigated instigating
sweatshirt:11.2 sweatshirts
transporter:11.- transporters
concerto:11.4 concertos
confide:11.4 confided confides confiding
bray:11.- braying
tramp:11.3 tramps tramping
acidic:11.4
adherence:11.-
amnesia:11.-
angrily:11.1
appellate:11.-
armoured:11.-
ascension:11.-
aspirin:11.2
ax:11.3
benevolent:11.3
bestseller:11.3
borderline:11.-
charisma:11.-
cognition:11.-
cornish:11.-
cylindrical:11.-
deceptive:11.3
devastation:11.-
devout:11.-
disproportionate:11.-
divisive:11.-
ebony:11.-
embroidered:11.-
erratic:11.-
hindsight:11.5
homophobia:11.-
indifference:11.-
indispensable:11.3
infirmary:11.-
intellectually:11.-
interstellar:11.-
intoxicated:11.-
involuntary:11.-
issuance:11.-
itchy:11.-
libel:11.-
ludicrous:11.4
maize:11.-
malice:11.5
munitions:11.-
myrtle:11.-
nemesis:11.-
originality:11.3
orioles:11.-
ornamental:11.4
pancreatic:11.-
perseverance:11.3
picky:11.3
populace:11.-
propagation:11.-
randomized:11.-
regal:11.-
relativity:11.3
sheen:11.-
sincerity:11.3
sinful:11.-
socioeconomic:11.-
spontaneously:11.4
sturgeon:11.-
textual:11.-
unaffected:11.-
undeniable:11.-
upstate:11.-
vigilant:11.-
viva:11.-
worldly:11.3
innovator:11.2 innovators
hex:11.- hexes
fend:11.- fending fended
passer:11.- passers
whisk:11.- whisked whisking whisks
appease:11.- appeasing appeased
testicle:11.- testicles
pry:11.- prying pried
obliterate:11.- obliterated obliterating obliterates
sizzle:11.- sizzling sizzles
decompose:11.- decomposed decomposing decomposes
embodiment:11.5 embodiments
distillery:11.- distilleries
sunscreen:11.- sunscreens
smite:11.- smitten smote smiting
nab:11.- nabbed nabbing nabs
incidental:11.- incidentals
dossier:11.- dossiers
lordship:11.- lordships
watercolor:11.- watercolors
animate:11.3 animating animates
exhale:11.- exhaled exhaling exhales
luncheon:11.- luncheons
lug:11.- lugs lugging lugged
clasp:11.- clasped clasps clasping
smuggler:11.- smugglers
identifier:11.- identifiers
skit:11.- skits
casket:11.- caskets
raja:11.- rajas
dispel:11.- dispelled dispelling dispels
sift:11.- sifting sifted
sear:11.- searing seared
bulky:11.4 bulkier
quay:11.- quays
fundamentalist:11.- fundamentalists
boa:11.- boas
gnome:11.- gnomes
cavern:11.- caverns
shingle:11.- shingles
preclude:11.- precluded precludes precluding
sprinter:11.- sprinters
stag:11.- stags
penalize:11.3 penalized penalizing penalizes
dogma:11.- dogmas
deletion:11.- deletions
redhead:11.- redheads
debunk:11.- debunked debunking debunks
realist:11.4 realists
tether:11.- tethered tethering tethers
walkway:11.- walkways
underwrite:11.- underwriting underwritten
ovation:11.- ovations
accolade:11.- accolades
advantageous:11.4
afloat:11.-
agility:11.5
archipelago:11.-
bloated:11.-
causal:11.-
centrally:11.-
colonialism:11.-
deficient:11.5
demonic:11.-
disgraceful:11.-
eerie:11.-
enraged:11.-
exponential:11.-
fatally:11.-
frantic:11.-
grossly:11.-
handwritten:11.-
heartless:11.-
hectic:11.-
holistic:11.-
hormonal:11.-
intrusive:11.-
joyous:11.-
lunchtime:11.1
mace:11.-
malignant:11.-
mascara:11.-
matchmaking:11.-
measles:11.-
millennial:11.-
molten:11.-
negligent:11.4
nil:11.-
passionately:11.3
plaid:11.-
playback:11.-
plush:11.-
precedence:11.-
pristine:11.-
prognosis:11.-
realistically:11.-
retrieval:11.-
saline:11.-
scarcely:11.3
shipbuilding:11.-
smoky:11.-
temperate:11.3
thematic:11.-
ultraviolet:11.-
unbiased:11.-
uncanny:11.5
ungrateful:11.-
untreated:11.3
usefulness:11.-
vandalism:11.-
wrongful:11.-
crayon:11.- crayons
calamity:11.5 calamities
galley:11.- galleys
mismatch:11.- mismatched mismatches
itinerary:11.4 itineraries
anoint:11.- anointed anointing
hoof:11.- hooves hoofs
smirk:11.- smirking smirked smirks
ballpark:11.- ballparks
cyst:11.- cysts
dignify:11.3 dignified
aroma:11.- aromas
delicacy:11.3 delicacies
caress:11.- caressing caresses caressed
twinkle:11.3 twinkling
tropic:11.3 tropics
daze:11.2 dazed
electrolyte:11.- electrolytes
nomad:11.3 nomads
cot:11.- cots
canister:11.- canisters
consonant:11.2 consonants
filament:11.- filaments
nightingale:11.- nightingales
catheter:11.- catheters
heretic:11.- heretics
shard:11.- shards
bystander:11.- bystanders
clump:11.- clumps clumping clumped
peat:11.- peats
puma:11.- pumas
detergent:11.- detergents
fingernail:11.3 fingernails
stub:11.- stubs stubbed
crutch:11.- crutches
mutate:11.- mutated mutating mutates
munch:11.4 munching munched
aeroplane:11.0 aeroplanes
volley:11.- volleys
subgroup:11.- subgroups
detox:11.- detoxing
roundup:11.4 roundups
wrongdoing:11.- wrongdoings
sod:11.- sods sodding
madman:11.- madmen
stoppage:11.- stoppages
engulf:11.3 engulfed engulfing engulfs
splice:11.- splicing spliced splices
decentralize:11.5 decentralized
spoof:11.- spoofing spoofed spoofs
shank:11.- shanks
grope:11.- groping groped
rosy:11.3 rosier
connotation:11.5 connotations
skateboard:11.3 skateboards
cello:11.3 cellos
physique:11.4 physiques
cranberry:11.- cranberries
complexion:11.3 complexions
modulation:11.- modulations
multiplier:11.- multipliers
scorn:11.4 scorned
debtor:11.- debtors
importer:11.- importers
baroque:11.5
behavioural:11.-
berg:11.-
blindly:11.3
canonical:11.-
cautiously:11.-
ceasefire:11.-
celery:11.-
dissatisfaction:11.3
earthly:11.-
escalation:11.-
ethos:11.5
fleeting:11.-
fro:11.-
furnishings:11.-
inaugurated:11.-
intestinal:11.-
mamma:11.3
manic:11.-
measurable:11.-
oblivion:11.-
preparedness:11.-
primal:11.-
quid:11.-
receptive:11.-
reelection:11.-
reindeer:11.-
rendezvous:11.-
selectively:11.-
simplistic:11.-
supervisory:11.-
takeaway:11.2
treacherous:11.5
untold:11.-
versatility:11.4
voicemail:11.-
gentile:11.- gentiles
fathom:11.- fathoms
linkage:11.- linkages
rewind:11.- rewinding rewound
daydream:11.4 daydreaming daydreams
pap:11.- paps
modulate:11.- modulated modulating modulates
precipitate:11.- precipitated precipitating precipitates
ruffle:11.- ruffled ruffles ruffling
hamstring:11.- hamstrings hamstrung
tam:11.- tams
circumvent:11.- circumvented circumventing
innovate:11.4 innovating innovated
schoolboy:11.- schoolboys
streamer:11.- streamers
mirage:11.- mirages
terminator:11.- terminators
subsection:11.- subsections
tremor:11.3 tremors
firefly:11.- fireflies
tempest:11.- tempests
envisage:11.4 envisaged envisages
shimmer:11.5 shimmering shimmers
undress:11.2 undressed undressing
counteract:11.- counteracting counteracts counteracted
serviceman:11.- servicemen
motorbike:11.3 motorbikes
truffle:11.- truffles
falter:11.3 faltered faltering falters
annihilate:11.- annihilated annihilating annihilates
janitor:11.- janitors
chaser:11.- chasers
expend:11.- expended expending
tic:11.- tics
naturalist:11.- naturalists
retiree:11.- retirees
thong:11.- thongs
ooze:11.- oozing oozes oozed
artefact:11.- artefacts
chute:11.- chutes
introvert:11.- introverted introverts
terrorize:11.- terrorized terrorizing terrorizes
toil:11.3 toiling toiled toils
predicament:11.3 predicaments
lien:11.- liens
tentacle:11.- tentacles
pertain:11.- pertains pertained
moot:11.- mooted
sitter:11.- sitters
deduce:11.3 deduced deducing deduces
lymphoma:11.- lymphomas
huff:11.- huffing huffed huffs
swerve:11.- swerved swerving swerves
predictor:11.3 predictors
dispensary:11.4 dispensaries
sauna:11.4 saunas
carat:11.- carats
analytic:11.-
attributable:11.-
chunky:11.-
cohesive:11.-
contentious:11.-
cosy:11.3
dehydration:11.-
digestion:11.-
dissatisfied:11.3
entrenched:11.-
explanatory:11.4
extremism:11.-
filtration:11.-
fungal:11.-
gloom:11.-
hydra:11.-
hypocritical:11.4
illustrious:11.-
indigo:11.-
irregularities:11.-
latency:11.-
lousy:11.3
oblivious:11.-
overt:11.-
pajamas:11.3
perjury:11.-
pious:11.-
prematurely:11.-
resurgence:11.-
scuba:11.3
seamless:11.-
sickening:11.-
smug:11.4
spectroscopy:11.-
stagnant:11.-
thine:11.-
toughness:11.4
unanswered:11.-
unethical:11.-
uptown:11.-
urinary:11.-
valiant:11.-
laureate:11.- laureates
renter:11.- renters
yelp:11.- yelping yelps
buoy:11.- buoys buoyed
intangible:11.- intangibles
redwood:11.- redwoods
environmentalist:11.2 environmentalists
gable:11.- gables
refuel:11.- refueling refuelling refueled
overrule:11.- overruled overruling
parse:11.- parsing parsed parses
reassurance:11.4 reassurances
hairdresser:11.2 hairdressers
skyrocket:11.- skyrocketed skyrocketing skyrockets
caveat:11.- caveats
pixie:11.- pixies
tome:11.- tomes
flask:11.4 flasks
alderman:11.- aldermen
stretcher:11.- stretchers
rediscover:11.4 rediscovered rediscovering
ascribe:11.- ascribed ascribing ascribes
honk:11.4 honking honked honks
snitch:11.- snitches snitching snitched
stimulant:11.3 stimulants
orc:11.- orcs
rescind:11.- rescinded rescinding
banjo:11.- banjos
chevron:11.- chevrons
louse:11.- lice
christen:11.- christened christening
detour:11.- detours
refinement:11.- refinements
reparation:11.- reparations
gape:11.4 gaping gapes
peddle:11.- peddling peddled peddles
sash:11.- sashes
masquerade:11.- masquerading masquerades
auctioneer:11.- auctioneers
kennel:11.- kennels
dormitory:11.3 dormitories
eyelash:11.3 eyelashes
sprain:11.- sprained sprains
budge:11.- budging budged
thistle:11.- thistles
nebula:11.- nebulae
goldsmith:11.- goldsmiths
medalist:11.- medalists
thermometer:11.3 thermometers
forgery:11.- forgeries
knack:11.5 knacks
assailant:11.- assailants
pane:11.- panes
shelve:11.- shelved shelving
elude:11.4 eluded eludes eluding
beech:11.- beeches
wobble:11.- wobbling wobbles wobbled
grumble:11.4 grumbling grumbled grumbles
moustache:11.3 moustaches
pendulum:11.4 pendulums
tortilla:11.- tortillas
attentive:11.3
beige:11.-
blasphemy:11.-
bran:11.-
carnage:11.-
conclusive:11.-
considerate:11.-
depressive:11.5
disproportionately:11.-
emery:11.-
epidemiology:11.-
exhaustive:11.-
exponentially:11.-
externally:11.-
fermentation:11.-
fiasco:11.-
fright:11.2
fruitful:11.-
gastric:11.-
gilded:11.-
hastily:11.3
horizontally:11.-
hurtful:11.-
leafy:11.-
periphery:11.-
polarized:11.-
predetermined:11.-
prepaid:11.-
priesthood:11.-
punishable:11.-
satanic:11.-
sclerosis:11.-
selfless:11.3
serenity:11.-
sonar:11.-
stabilization:11.-
stony:11.-
subtly:11.4
tudor:11.-
unequal:11.-
unresolved:11.-
unspecified:11.-
emanate:11.- emanating emanates emanated
gull:11.- gulls
exalt:11.3 exalted exalts
troupe:11.- troupes
pathologist:11.- pathologists
diverge:11.4 diverged diverging diverges
seep:11.- seeping seeps seeped
helix:11.- helices
induct:11.4 inducted
vigil:11.- vigils
shackle:11.- shackles shackled
receptionist:11.1 receptionists
hunch:11.- hunched hunches
armament:11.- armaments
grassland:11.- grasslands
reorganize:11.3 reorganized reorganizing
bayonet:11.- bayonets
prodigy:11.- prodigies
enactment:11.- enactments
ensign:11.- ensigns
babysitter:11.2 babysitters
cardigan:11.3 cardigans
infidelity:11.- infidelities
retainer:11.- retainers
misrepresent:11.- misrepresented misrepresenting misrepresents
shriek:11.- shrieking shrieks shrieked
colonize:11.- colonized colonizing
pretext:11.- pretexts
scribe:11.- scribes
reprimand:11.- reprimanded reprimands reprimanding
crotch:11.- crotches
mutiny:11.- mutinied
replenish:11.- replenished replenishing
friar:11.- friars
sociologist:11.- sociologists
transfusion:11.3 transfusions
flaunt:11.- flaunting flaunts flaunted
downplay:11.- downplayed downplaying downplays
testimonial:11.5 testimonials
encircle:11.- encircled encircling encircles
greyhound:11.- greyhounds
predicate:11.3 predicated predicates
triathlon:11.- triathlons
ultimatum:11.- ultimatums
sissy:11.- sissies
indulgence:11.5 indulgences
balm:11.- balms
customization:11.- customizations
allotment:11.5 allotments
bristle:11.- bristles bristling bristled
bane:11.- banes
expanse:11.- expanses
afflicted:11.-
believable:11.-
bitterly:11.3
bloodshed:11.-
cheddar:11.-
chilli:11.1
cholera:11.-
compulsive:11.-
congenital:11.-
construed:11.-
consular:11.-
corrective:11.-
extortion:11.4
feral:11.-
generously:11.3
hasty:11.2
improbable:11.3
incarcerated:11.-
ineligible:11.-
journalistic:11.-
mahogany:11.-
markedly:11.-
mockery:11.-
occult:11.-
pediatrics:11.-
perpendicular:11.-
plywood:11.-
proficient:11.-
punctuation:11.1
purification:11.-
ramifications:11.-
readable:11.4
recourse:11.5
removable:11.-
retrospect:11.2
sequential:11.-
smelly:11.-
spiritually:11.-
sporadic:11.-
stationery:11.-
tights:11.1
tofu:11.-
tubing:11.-
undue:11.-
unprotected:11.-
unsettling:11.4
upscale:11.-
wacky:11.-
wearable:11.-
wreckage:11.-
quadruple:11.- quadrupled quadrupling
legislate:11.3 legislated legislating
requisite:11.- requisites
skeptic:11.- skeptics
toot:11.- tooting toots
antidote:11.5 antidotes
incision:11.4 incisions
posit:11.5 posited posits positing
confound:11.- confounding confounded confounds
tracer:11.- tracers
watchdog:11.- watchdogs
hippo:11.- hippos
enchant:11.- enchanting enchants
longitude:11.- longitudes
plump:11.- plumper plumped plumping
microbe:11.3 microbes
posse:11.- posses
infestation:11.- infestations
delude:11.- deluded deluding
aggregation:11.- aggregations
abrasive:11.- abrasives
limousine:11.- limousines
filly:11.- fillies
lander:11.- landers
throb:11.- throbbing throbs
hiccup:11.- hiccups
extremity:11.- extremities
potty:11.- potties
booby:11.- boobies
fresco:11.- frescoes frescos
pueblo:11.- pueblos
headmaster:11.- headmasters
heartland:11.- heartlands
suture:11.- sutures suturing
ester:11.- esters
canvass:11.- canvassing canvassed canvasses
electrify:11.- electrified electrifying
reactionary:11.- reactionaries
cheeseburger:11.- cheeseburgers
spectre:11.- spectres
torus:11.- tori
frigate:11.3 frigates
silo:11.- silos
resurface:11.- resurfaced resurfacing resurfaces
materialize:11.5 materialized materializes
vocation:11.- vocations
floss:11.- flossing
screenwriter:11.4 screenwriters
italic:11.- italics
callous:11.5 callus calluses calli
wafer:11.- wafers
bathe:12.2 bathes
utensil:12.4 utensils
watchman:12.- watchmen
adamant:12.-
airspace:12.-
annotated:12.-
archival:12.5
ardent:12.-
assorted:12.-
badminton:12.1
bedrock:12.-
boldly:12.2
brittle:12.-
cheaply:12.-
cohesion:12.-
defensively:12.-
defunct:12.-
disapproval:12.3
disobedience:12.-
electronically:12.3
emancipation:12.-
entropy:12.-
epitome:12.-
extradition:12.-
eyesight:12.2
fishy:12.-
frail:12.-
goldfish:12.-
grotesque:12.-
hooded:12.-
horrid:12.-
impractical:12.3
irreversible:12.-
lawless:12.-
leggings:12.-
mayoral:12.-
medley:12.-
minimalist:12.-
objectively:12.-
postgraduate:12.-
predominant:12.-
resale:12.-
scandalous:12.-
securely:12.-
shabby:12.3
solace:12.-
symmetrical:12.-
topography:12.5
unexplained:12.-
unintended:12.-
unmanned:12.4
unsolved:12.-
unsuccessfully:12.-
uptake:12.-
vantage:12.-
zeal:12.-
suitor:12.4 suitors
bouncer:12.- bouncers
omen:12.- omens
painkiller:12.- painkillers
stow:12.- stowed stowing
hermit:12.5 hermits
clergyman:12.- clergymen
conspirator:12.- conspirators
outcast:12.- outcasts
loco:12.- locos
blindfold:12.- blindfolded blindfolds
nacho:12.- nachos
roadblock:12.- roadblocks
nook:12.- nooks
contaminant:12.- contaminants
tweed:12.- tweeds
absurdity:12.- absurdities
armchair:12.1 armchairs
undercut:12.- undercutting undercuts
hiker:12.- hikers
secretion:12.- secretions
spire:12.5 spires
squeal:12.- squealing squealed squeals
diode:12.- diodes
campaigner:12.- campaigners
weasel:12.- weasels
aristocrat:12.- aristocrats
slumber:12.- slumbering slumbers
boner:12.- boners
recoil:12.- recoiled recoils
chainsaw:12.- chainsaws
seedling:12.4 seedlings
showroom:12.- showrooms
sorcerer:12.- sorcerers
reissue:12.5 reissued reissues
polynomial:12.- polynomials
rower:12.- rowers
fluff:12.- fluffed fluffing
pantry:12.- pantries
tombstone:12.- tombstones
bailout:12.- bailouts
overdo:12.- overdone overdoing overdid
accompaniment:12.- accompaniments
fielder:12.- fielders
provocation:12.5 provocations
consort:12.- consorts consorting
embroidery:12.- embroideries
presumption:12.- presumptions
scapegoat:12.- scapegoats scapegoating
subvert:12.- subverted subverting subverts
secrete:12.- secreted secreting secretes
clique:12.- cliques
pretzel:12.- pretzels
impersonate:12.4 impersonating impersonated impersonates
forte:12.- fortes
lifeline:12.- lifelines
hallow:12.- hallowed hallows
handkerchief:12.2 handkerchiefs
leakage:12.- leakages
underside:12.- undersides
incubator:12.- incubators
evangelist:12.- evangelists
disprove:12.- disproved disproven disproving disproves
newt:12.- newts
grub:12.- grubs grubbing
fortification:12.- fortifications
mull:12.- mulling mulled mulls
adversely:12.3
astonished:12.3
audacity:12.-
barbaric:12.-
blurry:12.-
bravely:12.2
coercion:12.-
concerted:12.-
departmental:12.-
dialysis:12.-
divisional:12.-
emptiness:12.-
faithfully:12.-
firepower:12.-
fixation:12.-
formative:12.-
gastrointestinal:12.-
gratification:12.-
gruesome:12.4
harshly:12.-
imaginable:12.-
impetus:12.-
impulsive:12.3
inhuman:12.-
latent:12.4
limitless:12.4
literate:12.-
localization:12.-
lowly:12.-
lucid:12.-
merciful:12.-
misinformation:12.-
mobilization:12.-
monoxide:12.-
musically:12.-
nervously:12.3
nighttime:12.-
parasitic:12.5
parsley:12.-
poignant:12.-
polio:12.3
potency:12.-
precarious:12.-
privatization:12.-
quaint:12.-
redistribution:12.-
richly:12.-
secession:12.-
sectarian:12.-
seminal:12.-
serene:12.3
silica:12.-
smokey:12.-
sophistication:12.-
thinly:12.-
transverse:12.-
trident:12.-
unison:12.4
unprepared:12.-
unrestricted:12.-
unsuitable:12.3
unthinkable:12.-
venerable:12.-
wasteful:12.2
enigma:12.- enigmas
tangent:12.- tangents
refrigerate:12.- refrigerated refrigerating
liquidate:12.- liquidated liquidating
cabaret:12.- cabarets
chauffeur:12.- chauffeurs chauffeured
blowout:12.- blowouts
modernist:12.- modernists
scribble:12.3 scribbled scribbling scribbles
regroup:12.- regrouped regrouping
pug:12.- pugs
nostril:12.3 nostrils
tangle:12.4 tangles tangling
benefactor:12.- benefactors
unwind:12.- unwinding unwound
straddle:12.- straddling straddles straddled
unsettle:12.4 unsettled
acorn:12.- acorns
hawthorn:12.- hawthorns
chimpanzee:12.1 chimpanzees
vertebrate:12.- vertebrates
sender:12.- senders
tarnish:12.- tarnished tarnishing
mannequin:12.- mannequins
lair:12.- lairs
pulpit:12.- pulpits
fireball:12.- fireballs
muck:12.- mucking mucked
custodian:12.- custodians
signatory:12.- signatories
espouse:12.- espoused espousing espouses
pelt:12.- pelts pelted pelting
seaweed:12.2 seaweeds
bile:12.- biles
magnolia:12.- magnolias
waver:12.- wavering wavered wavers
drizzle:12.- drizzled drizzling
sprinkler:12.- sprinklers
lollipop:12.- lollipops
sympathize:12.3 sympathized sympathizing sympathizes
blot:12.- blotting blotted blots
ploy:12.4 ploys
fiend:12.4 fiends
schematic:12.- schematics
revolutionize:12.3 revolutionized revolutionizing
advisable:12.-
angst:12.5
apathy:12.-
assortment:12.-
bandwagon:12.-
bison:12.-
cartilage:12.-
cleanliness:12.-
concurrently:12.-
contraception:12.-
convex:12.-
culmination:12.3
dank:12.-
decomposition:12.3
dehydrated:12.-
detriment:12.4
discretionary:12.-
dismal:12.4
disparate:12.-
dissemination:12.5
domestically:12.4
equator:12.-
eternally:12.3
forcefully:12.3
foreground:12.-
fruity:12.-
godly:12.3
groin:12.-
gunpowder:12.-
heroism:12.-
hierarchical:12.-
inventive:12.-
kosher:12.-
liquidation:12.-
macho:12.-
maestro:12.3
microscopy:12.3
morbid:12.-
multiplication:12.-
mysteriously:12.-
nonfiction:12.-
olympia:12.3
orchestral:12.3
ordinarily:12.4
orthodoxy:12.-
paternal:12.4
pelvis:12.-
polarization:12.-
preoccupied:12.-
protracted:12.-
remuneration:12.-
reputed:12.-
richness:12.-
secretive:12.-
silky:12.-
smallpox:12.-
sociological:12.-
speechless:12.-
sunken:12.-
tragically:12.-
understandably:12.-
undisputed:12.-
unprofessional:12.-
visceral:12.-
vividly:12.2
whaling:12.-
worldview:12.3
topology:12.- topologies
hilly:12.- hillier
shawl:12.- shawls
upheaval:12.4 upheavals
speciality:12.- specialities
scallop:12.- scallops scalloped
refinance:12.- refinancing refinanced
decal:12.- decals
westerner:12.- westerners
lubricant:12.- lubricants
punter:12.- punters
ripper:12.- rippers
terminus:12.- termini
philanthropist:12.5 philanthropists
caster:12.- casters
droplet:12.- droplets
loader:12.- loaders
airman:12.- airmen
flier:12.- fliers
protrude:12.5 protruding protrudes protruded
snowfall:12.- snowfalls
stopper:12.- stoppers
disobey:12.- disobeyed disobeying disobeys
hologram:12.- holograms
kiln:12.- kilns
lull:12.- lulled lulls lulling
goof:12.- goofing goofed goofs
incursion:12.- incursions
epoch:12.- epochs
slag:12.- slags
heartache:12.- heartaches
opal:12.- opals
armory:12.5 armories
cutoff:12.- cutoffs
inquest:12.- inquests
cannibal:12.- cannibals
financier:12.- financiers
oar:12.- oars
rune:12.- runes
tampon:12.- tampons
wasteland:12.- wastelands
backlog:12.- backlogs
beater:12.- beaters
complainant:12.- complainants
subtlety:12.- subtleties
cadre:12.- cadres
buckeye:12.- buckeyes
sulfate:12.- sulfates
lowland:12.3 lowlands
resell:12.- resold reselling
squeak:12.- squeaking squeaks squeaked
hammock:12.- hammocks
layoff:12.- layoffs
scrutinize:12.4 scrutinized scrutinizing
shoal:12.5 shoals
cheesecake:12.- cheesecakes
sweeten:12.- sweetened sweetening
snuff:12.- snuffed
trucker:12.- truckers
foothill:12.- foothills
catapult:12.- catapulted catapults
embellish:12.- embellished embellishing
mussel:12.- mussels
alkaline:12.-
alum:12.-
archery:12.-
arterial:12.-
asparagus:12.-
attractiveness:12.3
auditory:12.-
aversion:12.-
awkwardly:12.-
biennial:12.-
bologna:12.-
bony:12.3
bulletproof:12.-
cessation:12.4
cypress:12.-
dandy:12.-
dependable:12.3
emeritus:12.-
emigration:12.-
enthusiastically:12.3
extant:12.5
fictitious:12.-
firsthand:12.-
flashy:12.-
floppy:12.-
fluoride:12.-
frat:12.-
geologic:12.-
hypnosis:12.-
immersive:12.-
impeccable:12.5
inbound:12.-
inflatable:12.-
instinctively:12.4
intolerant:12.-
jellyfish:12.-
judo:12.3
malpractice:12.-
manipulative:12.-
marginally:12.4
microbiology:12.-
modernity:12.-
nectar:12.2
oft:12.-
perpetrated:12.-
pessimistic:12.3
phosphorus:12.-
psychotherapy:12.-
regency:12.-
seasonally:12.-
sluggish:12.-
submissive:12.-
suede:12.-
summertime:12.-
teal:12.-
timid:12.4
uncut:12.-
uninterrupted:12.-
disengage:12.- disengaged disengaging disengages
disillusion:12.3 disillusioned
ebb:12.5 ebbing ebbs ebbed
parenthesis:12.- parentheses
disallow:12.- disallowed disallowing
yolk:12.- yolks
gage:12.- gages
gearbox:12.- gearboxes
storyteller:12.2 storytellers
schoolgirl:12.3 schoolgirls
cordon:12.5 cordoned cordons
crackle:12.- crackling crackles crackled
glider:12.- gliders
encapsulate:12.- encapsulated encapsulates encapsulating
envelop:12.- enveloped enveloping envelops
ravine:12.- ravines
canteen:12.2 canteens
workstation:12.- workstations
liturgy:12.- liturgies
horseshoe:12.- horseshoes
upland:12.- uplands
appointee:12.- appointees
rowdy:12.- rowdies
axiom:12.5 axioms
delinquent:12.- delinquents
observance:12.- observances
ratchet:12.- ratcheting ratchets
snub:12.- snubbed snubs snubbing
saber:12.- sabers
annotation:12.- annotations
lira:12.- lire
downturn:12.- downturns
blaster:12.- blasters
solicitation:12.- solicitations
pitfall:12.- pitfalls
locale:12.- locales
scoreboard:12.- scoreboards
nibble:12.- nibbling nibbles nibbled
adherent:12.- adherents
exterminate:12.- exterminated exterminating
licensee:12.- licensees
workman:12.3 workmen
meander:12.- meandering meanders meandered
reminisce:12.4 reminiscing reminisces reminisced
lunge:12.- lunges lunged lunging
imperialist:12.- imperialists
vouch:12.- vouched vouching
armpit:12.- armpits
apiece:12.-
appalled:12.-
appreciative:12.3
bittersweet:12.-
chemically:12.-
cinematography:12.5
coincidentally:12.-
conducive:12.-
conscientious:12.4
consensual:12.-
crystalline:12.-
cyanide:12.-
deceit:12.4
derogatory:12.-
eastward:12.3
estranged:12.-
euphoria:12.5
fahrenheit:12.-
fluorescence:12.-
forceful:12.-
grassy:12.-
housekeeping:12.-
infiltration:12.-
insidious:12.-
intimately:12.-
jargon:12.5
logistical:12.-
luminous:12.-
malnutrition:12.-
mayonnaise:12.-
melodic:12.-
meticulous:12.5
modesty:12.-
nigh:12.5
nocturnal:12.4
paternity:12.-
patriarchal:12.-
pitiful:12.-
plethora:12.-
plutonium:12.-
psychosis:12.-
rabies:12.-
recurrent:12.-
religiously:12.-
responsibly:12.-
rightfully:12.-
saddened:12.-
secluded:12.-
shadowy:12.2
stepfather:12.3
tenderness:12.3
tubular:12.-
uneducated:12.-
unmarked:12.-
unreleased:12.-
upkeep:12.-
warmly:12.2
wavy:12.-
whirlwind:12.5
winnings:12.-
surcharge:12.- surcharges
sentry:12.- sentries
vex:12.- vexed vexing
undertaker:12.- undertakers
workflow:12.- workflows
wreak:12.- wreaking wreaked wreaks
partridge:12.- partridges
choreographer:12.- choreographers
sonata:12.- sonatas
bask:12.- basking basked
tripod:12.- tripods
edict:12.- edicts
parable:12.5 parables
sloth:12.- sloths
overture:12.- overtures
enlargement:12.- enlargements
hemorrhage:12.- hemorrhaging hemorrhages
recurrence:12.- recurrences
dynamo:12.- dynamos
singularity:12.- singularities
mishap:12.- mishaps
abomination:12.- abominations
gymnast:12.- gymnasts
handset:12.- handsets
rascal:12.- rascals
snowman:12.- snowmen
machete:12.- machetes
stairway:12.- stairways
rudder:12.- rudders
pastime:12.- pastimes
phobia:12.- phobias
tort:12.- torts
aptitude:12.5 aptitudes
backside:12.- backsides
bassist:12.- bassists
flannel:12.- flannels
prefecture:12.- prefectures
sheath:12.- sheaths
buttock:12.- buttocks
staunch:12.- staunchest
resistor:12.- resistors
flog:12.- flogging flogged
kidnapper:12.- kidnappers
deformation:12.- deformations
manicure:12.4 manicured manicures
medallion:12.- medallions
oscillation:12.- oscillations
incline:12.- inclines
centrist:12.- centrists
jolt:12.- jolted jolts jolting
accuser:12.- accusers
wholesaler:12.- wholesalers
aristocratic:12.-
arsenic:12.-
biologically:12.-
clout:12.-
comical:12.-
commemorative:12.-
corny:12.-
crucible:12.-
cryptic:12.-
diligent:12.2
dreamy:12.3
drenched:12.-
dung:12.-
embryonic:12.-
fragmentation:12.4
gracefully:12.-
gubernatorial:12.-
imp:12.4
implicitly:12.-
ingenuity:12.4
inorganic:12.-
lacy:12.-
lifeless:12.3
lovable:12.-
neurology:12.-
overland:12.-
parchment:12.-
plagiarism:12.-
proctor:12.-
prologue:12.-
relational:12.-
rotational:12.-
seductive:12.-
segmentation:12.-
sizeable:12.-
sludge:12.-
transplantation:12.-
truthfully:12.-
unfounded:12.-
unimportant:12.1
uninsured:12.-
untitled:12.-
valor:12.-
vernacular:12.-
virtuous:12.-
amuse:12.3 amuses
decimate:12.- decimated decimating
trifle:12.5 trifling trifles trifled
maul:12.- mauled mauling
gymnasium:12.- gymnasiums
embankment:12.- embankments
putt:12.- putts
mistreat:12.3 mistreated mistreating
ember:12.- embers
implore:12.- implored imploring implores
chirp:12.1 chirping chirps chirped
yam:12.- yams
baseman:12.- basemen
pang:12.- pangs
figurine:12.- figurines
chimp:12.- chimps
scoff:12.4 scoffed scoffing scoffs
airliner:12.- airliners
grocer:12.- grocers
tailgate:12.- tailgating
marquee:12.- marquees
absentee:12.3 absentees
nullify:12.- nullified nullifying nullifies
spinoff:12.- spinoffs
affliction:12.- afflictions
rove:12.- roving
reciprocate:12.- reciprocated reciprocating
stockholder:12.- stockholders
codex:12.- codices
kiosk:12.- kiosks
bicep:12.- biceps
misfit:12.- misfits
crossword:12.- crosswords
lockout:12.- lockouts
veneer:12.- veneers
quack:12.- quacks quacking
pare:12.- pared paring pares
moo:12.- moos
magma:12.- magmas
grasshopper:12.- grasshoppers
sonnet:12.3 sonnets
quark:12.- quarks
persevere:12.- persevered persevering
tycoon:12.4 tycoons
misinterpret:12.- misinterpreted misinterpreting
hunk:12.- hunks
agitation:12.- agitations
allusion:12.5 allusions
scourge:12.- scourges
valet:12.- valets
rut:12.- ruts rutting
vibrator:12.- vibrators
consummate:12.- consummated
instalment:12.- instalments
adoptive:12.-
alphabetical:12.3
alternately:12.-
annihilation:12.-
arbitrarily:12.-
auspices:12.-
catalytic:12.-
choral:12.-
chronology:12.5
convection:12.-
cretaceous:12.-
crunchy:12.-
curvature:12.-
diversification:12.-
effortlessly:12.-
envious:12.-
erroneous:12.-
familial:12.-
feces:12.-
frivolous:12.-
fruition:12.5
giddy:12.-
grandeur:12.-
homogeneous:12.-
ire:12.-
menstrual:12.-
metaphysical:12.-
meteorology:12.5
mindless:12.-
momentarily:12.3
narcissistic:12.3
negotiable:12.-
northward:12.3
pantheon:12.-
pictorial:12.-
prospectus:12.-
reciprocal:12.-
reverence:12.3
seduction:12.-
selfishness:12.-
serge:12.-
sketchy:12.-
southbound:12.-
stewardship:12.-
unbroken:12.-
versed:12.-
whiff:12.-
numeral:12.- numerals
melanoma:12.- melanomas
divergence:12.4 divergences
mower:12.- mowers
affix:12.- affixed affixes affixing
clench:12.4 clenched clenching
dropout:12.3 dropouts
remarry:12.- remarried
lark:12.3 larks
swagger:12.- swaggering
reek:12.- reeks reeking reeked
prawn:12.3 prawns
picker:12.- pickers
cipher:12.- ciphers
flamingo:12.- flamingos
councilman:12.- councilmen
carcinoma:12.- carcinomas
horoscope:12.- horoscopes
keg:12.- kegs
fawn:12.- fawning fawns
oldie:12.- oldies
locust:12.- locusts
wiener:12.- wieners
dampen:12.5 dampened dampening dampens
lager:12.- lagers
yogi:12.- yogis
jig:12.- jigs
impurity:12.- impurities
townhouse:12.- townhouses
detract:12.5 detracts detracted detracting
overuse:12.- overused
polygon:12.- polygons
pounce:12.4 pounced pounces pouncing
polytechnic:12.- polytechnics
chisel:12.4 chiseled chisels
squander:12.4 squandered squandering
maximise:12.- maximising
scavenger:12.5 scavengers
coax:12.5 coaxed coaxing
jinx:12.- jinxed
spasm:12.- spasms
saucer:12.2 saucers
halve:12.- halved halving
lifeguard:12.2 lifeguards
mutilation:12.- mutilations
personalise:12.4 personalised
rapture:12.5 raptures
angler:12.- anglers
adhesion:12.5 adhesions
glimmer:12.- glimmering glimmers
rook:12.- rooks
tuft:12.- tufts
cog:12.- cogs
impediment:12.4 impediments
triplet:12.- triplets
immigrate:12.2 immigrated immigrating
politico:12.- politicos
achievable:12.3
alchemy:12.-
americana:12.-
anatomical:12.-
apostolic:12.-
aristocracy:12.3
biochemical:12.-
botched:12.-
calibre:12.-
caliphate:12.-
carousel:12.-
circumcision:12.-
clandestine:12.-
crafty:12.-
debacle:12.-
defiant:12.-
deformed:12.-
elliptical:12.-
eloquent:12.3
eminence:12.5
equatorial:12.-
feeble:12.-
ferocious:12.4
forensics:12.-
fragrant:12.-
gallant:12.-
genitals:12.-
indebted:12.3
indecent:12.-
medial:12.-
mercantile:12.5
migratory:12.-
nomenclature:12.-
outback:12.3
outcry:12.-
panoramic:12.4
philanthropic:12.5
playhouse:12.-
preferential:12.-
propane:12.-
relentlessly:12.-
reusable:12.-
saffron:12.-
sassy:12.-
septic:12.-
shenanigans:12.-
subversive:12.-
suggestive:12.-
suitability:12.-
symmetric:12.-
totalitarian:12.-
translucent:12.-
unbalanced:12.-
unfavorable:12.-
unintentionally:12.-
uniqueness:12.-
woodwork:12.-
yellowish:12.-
sickle:12.- sickles
hospitalization:12.- hospitalizations
interlude:12.5 interludes
insurrection:12.- insurrections
sill:12.- sills
tsar:12.- tsars
vendetta:12.- vendettas
supermodel:12.- supermodels
whirl:12.- whirling whirled
freebie:12.- freebies
paddock:12.- paddocks
untouchable:12.- untouchables
executioner:12.- executioners
phenotype:12.- phenotypes
animator:12.- animators
promenade:12.5 promenades
inaccuracy:12.- inaccuracies
puritan:12.- puritans
wart:12.- warts
transgression:12.- transgressions
whitewash:12.- whitewashed whitewashing
schema:12.- schemas
thermostat:12.- thermostats
frighten:12.1 frightens
wearer:12.- wearers
pediatrician:12.- pediatricians
determinant:12.- determinants
inpatient:12.- inpatients
predate:12.- predates predated predating
animosity:12.- animosities
domesticate:12.4 domesticated
garnet:12.- garnets
downsize:12.3 downsizing downsized
supernova:12.- supernovae
overstate:12.- overstated overstating
intrude:12.3 intruding intruded intrudes
barter:12.- bartering bartered
shocker:12.- shockers
trampoline:12.4 trampolines
quill:12.- quills
elixir:12.- elixirs
rosary:12.- rosaries
stroller:12.- strollers
battleground:12.- battlegrounds
summarise:12.2 summarised summarises summarising
pseudonym:12.- pseudonyms
skunk:12.- skunks
feline:12.- felines
stoic:12.- stoics
hasten:12.- hastened hastening
foreshadow:12.- foreshadowed foreshadowing foreshadows
remit:12.5 remitted remitting
saxophone:12.- saxophones
acidity:12.-
ado:12.-
agrarian:12.-
airy:12.-
anew:12.-
bespoke:12.-
blatantly:12.-
brisk:12.-
bubbly:12.4
cauliflower:12.-
climatic:12.-
clockwise:12.-
clockwork:12.-
conformity:12.4
correlate:12.5
courteous:12.-
curiously:12.2
deforestation:12.3
demeanor:12.-
deplorable:12.-
deranged:12.-
distressing:12.3
downtime:12.-
downwards:12.-
equestrian:12.-
ethereal:12.-
fanfare:12.-
favorably:12.4
fondly:12.3
frosty:12.4
individuality:12.4
insurgent:12.-
intertwined:12.-
judgmental:12.-
linden:12.-
lupus:12.-
lymph:12.-
manure:12.-
meningitis:12.-
misogyny:12.-
oblique:12.5
obscurity:12.-
onslaught:12.-
organisational:12.-
palsy:12.-
paramilitary:12.-
platonic:12.-
polka:12.-
realisation:12.3
stiffness:12.-
therapeutics:12.-
transatlantic:12.4
uncontrolled:12.-
undecided:12.-
unparalleled:12.-
unsolicited:12.-
unworthy:12.-
duplication:12.3 duplications
campground:12.- campgrounds
glean:12.4 gleaned gleaning
gully:12.- gullies
biographer:12.- biographers
heron:12.- herons
cartoonist:12.- cartoonists
humanist:12.3 humanists
rivet:12.- riveted rivets
humanoid:12.- humanoids
spindle:12.- spindles
falsify:12.- falsified falsifying
parlour:12.- parlours
screwdriver:12.- screwdrivers
archetype:12.5 archetypes
constructor:12.- constructors
milligram:12.- milligrams
octave:12.- octaves
gauntlet:12.- gauntlets
aerosol:12.- aerosols
rerun:12.- reruns
permeate:12.3 permeates permeated permeating
ballerina:12.- ballerinas
ogre:12.- ogres
mogul:12.3 moguls
sociopath:12.- sociopaths
mime:12.- miming mimes
particulate:12.- particulates
holler:12.- hollering hollered hollers
vindicate:12.5 vindicated vindicates vindicating
suffix:12.2 suffixes
incriminate:12.- incriminating incriminated
overestimate:12.3 overestimated overestimating overestimates
wean:12.- weaning weaned
belittle:12.- belittling belittled belittles
bottleneck:12.- bottlenecks
bumble:12.- bumbling
escalator:12.1 escalators
wad:12.- wads wadding
soloist:12.- soloists
neuter:12.- neutered neutering
contrive:12.5 contrived
yoke:12.- yoked yokes
atrium:12.- atria
byproduct:12.- byproducts
milkshake:12.- milkshakes
bugger:12.- buggers buggered
microorganism:12.3 microorganisms
outgrow:12.3 outgrown outgrew outgrowing
bootleg:13.- bootlegs bootlegging
koala:13.- koalas
crony:13.5 cronies
vassal:13.- vassals
crypt:13.- crypts
reprise:13.- reprising reprised reprises
abbreviated:13.-
aerobic:13.-
aerodynamic:13.-
aesthetically:13.4
agreeable:13.4
algebraic:13.-
assertive:13.-
assimilation:13.5
breathless:13.2
carefree:13.3
companionship:13.-
complacent:13.-
coolant:13.-
courtship:13.-
craven:13.-
debilitating:13.-
electrically:13.-
entourage:13.-
foggy:13.0
functionally:13.-
furiously:13.3
gentry:13.-
glossary:13.-
groundwork:13.-
imposition:13.5
impromptu:13.-
lewd:13.-
mammalian:13.-
miraculously:13.-
nonexistent:13.-
notoriety:13.5
nutty:13.-
obedient:13.3
ornate:13.5
palpable:13.-
perverse:13.5
philharmonic:13.-
prophetic:13.4
radiology:13.-
remission:13.-
repentance:13.-
restitution:13.-
scholastic:13.-
sobriety:13.-
sorely:13.-
stagnation:13.-
stead:13.-
structurally:13.4
uniformly:13.-
unqualified:13.-
unquestionably:13.-
variously:13.-
watery:13.-
zoology:13.5
cuckoo:13.- cuckoos
blob:13.- blobs
coexist:13.- coexisting coexisted
cataract:13.- cataracts
idiom:13.2 idioms
vandal:13.5 vandals
prong:13.- pronged prongs
lob:13.- lobbed lobbing lobs
revitalize:13.- revitalized revitalizing
defraud:13.- defrauded defrauding
dispatcher:13.- dispatchers
whizz:13.- whiz whizzing whizzed
fluke:13.- flukes
postmaster:13.- postmasters
mink:13.- minks
ferret:13.- ferrets
stanza:13.3 stanzas
bobcat:13.- bobcats
expatriate:13.- expatriates
sampler:13.- samplers
schizophrenic:13.- schizophrenics
lilac:13.- lilacs
notary:13.- notaries
sully:13.- sullied
brainstorm:13.1 brainstorming
overwork:13.2 overworked overworking
altercation:13.- altercations
mouthpiece:13.- mouthpieces
novella:13.- novellas
chalet:13.- chalets
setter:13.- setters
federalist:13.- federalists
foray:13.- forays
garnish:13.- garnished
henchman:13.- henchmen
chairperson:13.- chairpersons
quail:13.- quails
magpie:13.5 magpies
authenticate:13.- authenticated authenticating
purr:13.- purring purrs purred
attainment:13.3 attainments
singleton:13.- singletons
downer:13.- downers
zap:13.- zapped zapping zaps
crux:13.- cruces
dud:13.- duds
enforcer:13.- enforcers
pimple:13.- pimples
rigor:13.- rigors
memento:13.- mementos momento
draught:13.3 draughts
medallist:13.- medallists
talon:13.- talons
parliamentarian:13.- parliamentarians
tusk:13.- tusks
oxidize:13.- oxidized oxidizing oxidizes
beckon:13.- beckons beckoning beckoned
flurry:13.- flurries
bookseller:13.- booksellers
infraction:13.- infractions
nobleman:13.3 noblemen
speck:13.- specks
campfire:13.- campfires
cubicle:13.- cubicles
faucet:13.- faucets
ruble:13.- rubles
dispenser:13.- dispensers
reprisal:13.- reprisals
lullaby:13.- lullabies
quell:13.- quelled quelling
accentuate:13.- accentuated accentuates accentuating
extraterrestrial:13.- extraterrestrials
cobble:13.- cobbled cobbles
abstinence:13.-
academically:13.-
arduous:13.5
barometer:13.3
bullion:13.-
bumpy:13.-
carp:13.-
castor:13.-
circumference:13.-
cleverly:13.-
composure:13.-
computerized:13.-
dispersion:13.-
doomsday:13.-
entangled:13.-
exploratory:13.-
finesse:13.-
firth:13.-
frantically:13.3
geothermal:13.-
gist:13.-
grievous:13.-
hopelessly:13.-
horticulture:13.-
impunity:13.-
infertility:13.-
informational:13.-
inline:13.-
insolvency:13.-
jokingly:13.-
laughable:13.-
makeshift:13.-
mathematically:13.-
menacing:13.5
nativity:13.-
nutritious:13.2
overdrive:13.-
penitentiary:13.-
perilous:13.-
popularly:13.-
pornographic:13.-
refrigeration:13.-
repulsive:13.-
respite:13.4
sadistic:13.-
samba:13.-
shaggy:13.-
sleepless:13.1
sulphur:13.3
tacky:13.-
throughput:13.-
transnational:13.-
turnpike:13.-
unattended:13.-
unbeatable:13.3
wares:13.4
snarl:13.- snarling snarled snarls
alchemist:13.- alchemists
siphon:13.- siphoning siphoned siphons
fantasize:13.- fantasizing fantasized fantasizes
tuxedo:13.- tuxedos
exponent:13.- exponents
loudspeaker:13.2 loudspeakers
retort:13.- retorted retorts
apricot:13.- apricots
forester:13.- foresters
sweetener:13.- sweeteners
molar:13.- molars
coon:13.- coons
swinger:13.- swingers
compulsion:13.4 compulsions
debug:13.- debugging
insinuate:13.- insinuating insinuated insinuates
demean:13.- demeaning demeaned demeans
moat:13.- moats
decoy:13.- decoys
conjugate:13.- conjugated conjugates
pheasant:13.- pheasants
duplex:13.- duplexes
enquire:13.3 enquired enquiring enquires
cadence:13.- cadences
chameleon:13.- chameleons
termite:13.- termites
totem:13.- totems
muddle:13.- muddled muddling
folio:13.- folios
bailiff:13.- bailiffs
cask:13.- casks
decommission:13.- decommissioning decommissioned
denominator:13.- denominators
destabilize:13.- destabilizing destabilized
shortfall:13.- shortfalls
transponder:13.- transponders
improvisation:13.- improvisations
reagent:13.- reagents
follicle:13.- follicles
urinate:13.- urinating urinated
anecdotal:13.-
anemia:13.-
autoimmune:13.-
bouncy:13.-
conceivable:13.3
congested:13.-
consecrated:13.-
contiguous:13.-
custard:13.-
definitively:13.-
deregulation:13.-
desolate:13.-
disarmament:13.-
dishonesty:13.3
doubly:13.3
equivalence:13.-
esoteric:13.-
euthanasia:13.-
flammable:13.-
grapefruit:13.4
hardness:13.-
humbly:13.-
incomprehensible:13.-
inertia:13.-
intolerable:13.-
laziness:13.1
madly:13.-
miserably:13.-
nerdy:13.-
nifty:13.-
ova:13.-
palladium:13.-
parmesan:13.-
piazza:13.-
possessive:13.2
pretentious:13.-
proximal:13.5
rapport:13.4
rudimentary:13.4
starboard:13.-
stereotypical:13.-
traumatized:13.-
uncharted:13.-
unforeseen:13.3
unsigned:13.-
unspoken:13.-
vehemently:13.-
weakly:13.3
critter:13.- critters
yak:13.- yaks
tithe:13.- tithes tithing
emigrant:13.- emigrants
aggressor:13.- aggressors
deflate:13.- deflated deflating
collude:13.- colluding colluded
thunderbolt:13.- thunderbolts
tunic:13.- tunics
analyzer:13.- analyzers
gouge:13.- gouging gouged gouges
harem:13.- harems
tenancy:13.- tenancies
snicker:13.- snickers snickering
acknowledgment:13.2 acknowledgments
varnish:13.- varnished varnishes
fillet:13.- fillets
insecticide:13.- insecticides
platelet:13.- platelets
dumpling:13.- dumplings
mew:13.- mews
reread:13.- rereading
fertilize:13.- fertilized fertilizing
despatch:13.- despatched despatches
stampede:13.- stampeding
freighter:13.- freighters
frustrate:13.- frustrates
llama:13.- llamas
flinch:13.- flinched flinching
deodorant:13.- deodorants
hoot:13.- hoots hooting
invertebrate:13.- invertebrates
rustle:13.4 rustling rustled
freckle:13.- freckles freckled
aneurysm:13.- aneurysms
florist:13.- florists
ohm:13.- ohms
quart:13.- quarts
lentil:13.- lentils
gobble:13.- gobbling gobbled gobbles
violinist:13.- violinists
apprehension:13.- apprehensions
sledge:13.- sledges sledging
ripen:13.- ripening ripened ripens
industrialist:13.- industrialists
inflow:13.- inflows
quench:13.- quenching quenched
alienation:13.-
anorexia:13.-
attrition:13.5
autopilot:13.5
baggy:13.-
ballast:13.-
blackjack:13.-
bloodstream:13.3
bluegrass:13.-
budgetary:13.-
bustling:13.3
cumbersome:13.-
curt:13.-
cyclic:13.-
cyclical:13.-
devotional:13.-
downloadable:13.-
eyeliner:13.-
firewood:13.-
foresight:13.-
hackney:13.-
indistinguishable:13.-
invitational:13.-
manhood:13.-
martyrdom:13.-
menopause:13.-
mutilated:13.-
opus:13.-
overtly:13.-
painless:13.-
perpetually:13.-
prenatal:13.-
probate:13.-
propensity:13.-
rundown:13.-
seniority:13.-
severance:13.-
shorthand:13.-
squarely:13.-
stepmother:13.3
telecommunication:13.-
theta:13.-
unconditionally:13.-
uncontrollable:13.2
undeniably:13.-
unorthodox:13.-
uproar:13.-
vertigo:13.-
vigilance:13.-
whistler:13.-
bode:13.- bodes
corset:13.- corsets
falsehood:13.- falsehoods
linguist:13.- linguists
bylaw:13.- bylaws
squint:13.5 squinting squints squinted
magnate:13.5 magnates
alibi:13.- alibis
absolve:13.- absolved absolving absolves
pacifist:13.- pacifists
publicist:13.- publicists
prerogative:13.- prerogatives
nib:13.- nibs
enrolment:13.- enrolments
gulp:13.3 gulps gulping gulped
automaton:13.- automata automatons
perm:13.- perms
dermatologist:13.- dermatologists
pretense:13.- pretenses
reflector:13.- reflectors
retell:13.2 retelling retold
theorize:13.- theorized theorizing
gilt:13.- gilts
centerpiece:13.- centerpieces
cocoon:13.5 cocoons
worshipper:13.- worshippers
subclass:13.- subclasses
hearth:13.- hearths
rebuttal:13.- rebuttals
corral:13.- corralled corrals
prefect:13.3 prefects
popularize:13.3 popularized popularizing
anesthetic:13.- anesthetics
dragonfly:13.- dragonflies
compatriot:13.- compatriots
aviator:13.- aviators
redistribute:13.- redistributed redistributing
twister:13.- twisters
modifier:13.- modifiers
quicken:13.- quickened quickening quickens
phonetic:13.- phonetics
stipulation:13.5 stipulations
observable:13.- observables
mainstay:13.- mainstays
ringer:13.- ringers
pout:13.- pouting pouted pouts
comer:13.- comers
slowdown:13.- slowdowns
brine:13.- brining
asterisk:13.- asterisks
dabble:13.- dabbled dabbling
hobo:13.- hobos
footpath:13.- footpaths
sedative:13.- sedatives
uproot:13.- uprooted uprooting
outdo:13.3 outdone outdid
splatter:13.3 splattered splattering splatters
acetate:13.-
anthrax:13.-
aqueous:13.-
authorship:13.-
axial:13.-
burnout:13.-
cancerous:13.-
caviar:13.-
contemplation:13.-
corolla:13.-
corrugated:13.-
cranky:13.-
curvy:13.-
disorderly:13.3
distraught:13.-
emergent:13.-
fortitude:13.-
geopolitical:13.-
harmonious:13.-
hitherto:13.5
hyperbolic:13.-
impedance:13.-
incubation:13.-
insignia:13.-
intercontinental:13.-
interplay:13.-
jigsaw:13.-
juniper:13.-
kindred:13.-
lon:13.-
mischievous:13.-
morphological:13.-
movable:13.-
mucus:13.-
mulberry:13.-
nameless:13.-
nightlife:13.2
omnibus:13.-
peacekeeping:13.-
pharmacology:13.-
preventable:13.-
provenance:13.-
provost:13.-
redress:13.-
reincarnation:13.-
rife:13.5
sax:13.-
shellfish:13.-
shrapnel:13.-
skateboarding:13.1
snowboarding:13.1
solidly:13.-
starry:13.-
supersonic:13.-
technologically:13.-
temperance:13.-
unchecked:13.-
unhappiness:13.3
unimaginable:13.3
unsustainable:13.4
utopian:13.-
warship:13.3
wholeheartedly:13.-
widowed:13.-
zenith:13.-
brooch:13.- brooches
neurologist:13.- neurologists
starling:13.- starlings
trafficker:13.- traffickers
creeper:13.- creepers
minivan:13.- minivans
fob:13.- fobs
counterpoint:13.- counterpoints
pus:13.- pura
lass:13.- lasses
informer:13.- informers
savor:13.- savoring savored
streetcar:13.- streetcars
disqualification:13.- disqualifications
sari:13.- saris
briefcase:13.- briefcases
antelope:13.- antelopes
caper:13.- capers
postman:13.2 postmen
wren:13.- wrens
amphibian:13.- amphibians
parishioner:13.- parishioners
allegory:13.5 allegories
loner:13.- loners
sterilize:13.- sterilized sterilizing
sheik:13.- sheiks
expressway:13.- expressways
quiver:13.5 quivering quivers
beagle:13.3 beagles
cleanser:13.- cleansers
shopkeeper:13.3 shopkeepers
ostrich:13.- ostriches
drugstore:13.1 drugstores
succulent:13.4 succulents
pique:13.- piqued
medicate:13.- medicated medicating
nymph:13.- nymphs
divulge:13.- divulged divulging
exclamation:13.- exclamations
petitioner:13.- petitioners
holster:13.- holsters
musket:13.- muskets
sine:13.- sines
bicker:13.- bickering
dissuade:13.- dissuaded
rafter:13.3 rafters
aberration:13.5 aberrations
hustler:13.- hustlers
articulation:13.5 articulations
rejuvenate:13.- rejuvenated rejuvenating
asymmetric:13.-
atrocious:13.-
autobiographical:13.-
avian:13.5
bayou:13.-
bodybuilding:13.-
bullish:13.-
cantor:13.-
chastity:13.-
chromium:13.-
circumstantial:13.-
closeness:13.4
conductivity:13.-
contextual:13.4
cuddly:13.-
depletion:13.-
dispersal:13.5
displeasure:13.3
effortless:13.4
fondness:13.2
ghostly:13.4
grouse:13.-
habitual:13.-
hazy:13.-
horticultural:13.-
idealistic:13.-
inflamed:13.-
inhumane:13.-
instantaneous:13.5
jobless:13.-
jurisprudence:13.-
justifiable:13.-
louvre:13.-
lovingly:13.2
observational:13.-
ombudsman:13.-
pancreas:13.-
powerfully:13.3
ratification:13.-
reclamation:13.-
sedentary:13.4
sightseeing:13.1
soggy:13.-
someplace:13.2
sorcery:13.-
spleen:13.-
starlight:13.-
steadfast:13.-
stylistic:13.4
superstitious:13.-
tentatively:13.-
thrice:13.-
touchy:13.-
tranquil:13.4
unplanned:13.-
unsuspecting:13.-
unwelcome:13.-
unwell:13.2
whit:13.-
roost:13.- roosting roosts
talker:13.- talkers
micron:13.- microns micra
talisman:13.- talismans
opiate:13.- opiates
dichotomy:13.- dichotomies
scarecrow:13.- scarecrows
snout:13.- snouts
crossbow:13.- crossbows
serenade:13.- serenaded serenades serenading
postulate:13.- postulated postulates
percentile:13.- percentiles
toggle:13.- toggles
repulse:13.- repulsed
amulet:13.- amulets
narcissist:13.- narcissists
rationalize:13.- rationalized rationalizing
amputation:13.- amputations
sporty:13.- sportier
southerner:13.- southerners
statistician:13.- statisticians
subsystem:13.- subsystems
devalue:13.- devalued devaluing devalues
pander:13.- pandering
bookie:13.- bookies
markup:13.- markups
exonerate:13.- exonerated exonerating
salesperson:13.3 salespeople
substantiate:13.5 substantiated
hypothesize:13.5 hypothesized
forerunner:13.- forerunners
ghoul:13.- ghouls
pothole:13.- potholes
smudge:13.- smudged smudges smudging
creole:13.- creoles
hooligan:13.- hooligans
hilltop:13.- hilltops
steamboat:13.- steamboats
feign:13.5 feigned feigning feigns
usurp:13.- usurped usurping
divest:13.- divested divesting
rout:13.- routs
gasket:13.- gaskets
elitist:13.4 elitists
ponytail:13.- ponytails
echelon:13.- echelons
disown:13.- disowned disowning
acutely:13.4
angelic:13.-
antisocial:13.-
aries:13.-
astral:13.-
astray:13.4
brownish:13.-
commotion:13.-
completeness:13.-
concierge:13.-
cummins:13.-
cynicism:13.4
debatable:13.-
diligently:13.5
doppler:13.-
dowry:13.3
duality:13.-
endearing:13.-
epilogue:13.-
etching:13.5
extermination:13.-
flotation:13.-
foreword:13.-
habitable:13.-
hegemony:13.-
hypnotic:13.-
inaction:13.-
inconclusive:13.-
inept:13.-
inexplicable:13.4
inseparable:13.3
institutionalized:13.-
intravenous:13.3
kinship:13.-
lactose:13.-
lenient:13.-
lube:13.-
modal:13.2
modernism:13.5
nomadic:13.-
penance:13.-
peroxide:13.-
postdoctoral:13.-
preposterous:13.-
preventative:13.-
proverbial:13.5
puffy:13.-
rabid:13.-
resonant:13.3
resultant:13.-
retinal:13.-
skillful:13.3
soulful:13.-
standoff:13.-
stately:13.4
sugary:13.-
suitably:13.3
tanned:13.3
toxicology:13.-
treachery:13.5
unbreakable:13.-
unmatched:13.-
viscosity:13.-
householder:13.- householders
stooge:13.- stooges
azalea:13.- azaleas
communicator:13.- communicators
loon:13.- loons
casserole:13.- casseroles
infidel:13.- infidels
twirl:13.- twirling twirled twirls
recline:13.- reclining reclined
bequeath:13.4 bequeathed
epistle:13.- epistles
heirloom:13.- heirlooms
subculture:13.3 subcultures
toolkit:13.- toolkits
decapitate:13.- decapitated decapitating
derivation:13.- derivations
whisker:13.- whiskers
commendation:13.4 commendations
hummingbird:13.- hummingbirds
oscillator:13.- oscillators
stabilizer:13.- stabilizers
hatchet:13.- hatchets
decry:13.- decried decrying decries
telecast:13.- telecasts
polarity:13.- polarities
impregnate:13.- impregnated impregnating
implode:13.- imploded imploding implodes
bosom:13.- bosoms
centurion:13.- centurions
emu:13.- emus
winch:13.- winches
riser:13.- risers
invariant:13.- invariants
metamorphosis:13.- metamorphoses
poodle:13.- poodles
centimetre:13.1 centimetres
chum:13.- chums
executor:13.- executors
hock:13.- hocking hocks
stonewall:13.- stonewalling stonewalled
pitchfork:13.- pitchforks
agonize:13.3 agonizing agonized
appetizer:13.- appetizers
ejection:13.- ejections
detonation:13.- detonations
bookshelf:13.1 bookshelves
adaptable:13.3
adjutant:13.-
amplification:13.4
aptly:13.-
armada:13.-
arousal:13.-
artistry:13.3
atypical:13.3
breezy:13.3
brunt:13.-
burgeoning:13.5
capitalization:13.-
cashmere:13.-
condensation:13.5
confluence:13.-
constipation:13.-
consultative:13.-
contraband:13.-
cookery:13.-
criminally:13.-
decisively:13.-
degeneration:13.-
democratically:13.-
eradication:13.-
ethnically:13.-
exhilarating:13.4
femininity:13.-
fickle:13.-
figurative:13.3
fraught:13.-
freshness:13.-
hickory:13.-
industrialized:13.-
informally:13.-
inhalation:13.-
intoxication:13.-
lasagna:13.-
mediocrity:13.5
midwestern:13.-
motorized:13.-
murky:13.-
neonatal:13.-
orally:13.-
overgrown:13.-
overpriced:13.-
patriarchy:13.-
pedagogy:13.-
pinto:13.-
readership:13.-
resolute:13.-
salient:13.-
seawater:13.2
sentient:13.4
spokeswoman:13.3
spotless:13.-
strenuous:13.-
strikingly:13.-
tungsten:13.-
unharmed:13.-
unilaterally:13.-
unintentional:13.-
unspeakable:13.-
untimely:13.-
whomever:13.-
wondrous:13.3
workable:13.-
subcontractor:13.- subcontractors
preset:13.- presets
maim:13.- maimed maiming
boomerang:13.- boomerangs
gopher:13.- gophers
dilate:13.- dilated dilating
osprey:13.- ospreys
flange:13.- flanges flanged
profanity:13.- profanities
poplar:13.- poplars
maggot:13.5 maggots
deviant:13.5 deviants
snob:13.- snobs
trapper:13.- trappers
censure:13.- censured
panelist:13.- panelists
sardine:13.- sardines
optimist:13.3 optimists
codify:13.- codified codifying
aquifer:13.- aquifers
furlong:13.- furlongs
oligarch:13.- oligarchs
pillage:13.- pillaging pillaged
toner:13.- toners
immunization:13.- immunizations
watermark:13.- watermarks watermarked
retrofit:13.- retrofitted retrofitting
cauldron:13.- cauldrons
schooner:13.- schooners
widower:13.- widowers
antler:13.- antlers
babble:13.5 babbling
dishonor:13.- dishonored
septum:13.- septa
stipend:13.- stipends
blockage:13.- blockages
hyena:13.- hyenas
wiper:13.- wipers
wring:13.- wringing wrung
abundantly:13.5
adoration:13.-
affectionately:13.3
bookshop:13.1
conversational:13.-
corrosive:13.-
cowardice:13.-
cyclops:13.-
dill:13.-
diseased:13.-
disgruntled:13.-
dizziness:13.-
enigmatic:13.-
esquire:13.-
ethically:13.4
fission:13.-
frugal:13.3
galore:13.-
genomic:13.5
groovy:13.-
gurney:13.-
handball:13.2
humankind:13.-
hydroelectric:13.-
immunology:13.-
limelight:13.-
logistic:13.-
macaroni:13.-
manganese:13.-
mantis:13.-
midsummer:13.-
momentous:13.-
nightfall:13.-
participatory:13.-
pneumatic:13.-
pointy:13.-
polyester:13.-
porridge:13.-
protester:13.-
refurbishment:13.4
renown:13.4
salaam:13.-
shambles:13.4
shrewd:13.-
slalom:13.-
stench:13.-
stochastic:13.-
subsistence:13.5
subterranean:13.-
superhuman:13.-
synchronization:13.-
tenacity:13.5
tolerable:13.-
understated:13.-
undeveloped:13.-
unknowingly:13.-
unwarranted:13.-
unwillingness:13.-
wishful:13.-
agnostic:13.- agnostics
inefficiency:13.- inefficiencies
headband:13.- headbands
berate:13.- berated berating berates
fixer:13.- fixers
middleman:13.- middlemen
recoup:13.- recouped recouping
congregate:13.4 congregated congregating
turntable:13.- turntables
harmonize:13.- harmonized harmonizing
seer:13.- seers
quip:13.4 quips quipped
deluge:13.- deluged
dilution:13.- dilutions
tabernacle:13.- tabernacles
breech:13.- breeches
apologist:13.- apologists
abet:13.- abetting abetted
petrochemical:13.- petrochemicals
blemish:13.- blemishes blemished
dimple:13.- dimples dimpled
arbitrator:13.- arbitrators
cusp:13.- cusps
alight:13.- alighted alighting
boarder:13.- boarders
preservative:13.- preservatives
sunburn:13.- sunburned sunburns
gravitate:13.5 gravitated gravitating
mistrust:13.- mistrusted
privatize:13.- privatized privatizing
flounder:13.- floundering floundered flounders
misread:13.- misreading
detest:13.4 detested detests
quash:13.- quashed quashing
overhang:13.- overhanging overhangs
extinguisher:13.- extinguishers
befall:13.- befell befallen befalls
layman:13.- laymen
troubleshoot:13.- troubleshooting
neutrino:13.- neutrinos
jetty:13.- jetties
almanac:13.- almanacs
capri:13.- capris
wraith:13.- wraiths
earphone:13.- earphones
misrepresentation:13.- misrepresentations
captor:13.- captors
overpay:13.- overpaid overpaying
belligerent:13.5 belligerents
cob:13.- cobs
blare:13.- blaring blared
augmentation:13.- augmentations
append:13.- appended appending
accountancy:13.-
acoustics:13.4
actuality:13.-
aeronautics:13.-
astute:13.-
attainable:13.3
bewildered:13.-
binoculars:13.-
brazen:13.-
burlesque:13.-
causation:13.-
condescending:13.-
conical:13.-
constitutionally:13.-
convincingly:13.-
copious:13.-
cordial:13.-
coy:13.-
craftsmanship:13.-
craziness:13.-
creatively:13.3
custodial:14.-
derelict:14.5
dignitaries:14.-
dory:14.-
egregious:14.-
elasticity:14.5
epoxy:14.5
fledgling:14.-
flimsy:14.-
gambit:14.5
gullible:14.-
haw:14.-
heathen:14.-
hereafter:14.-
idealism:14.-
interspersed:14.-
ironing:14.2
jerky:14.-
lawfully:14.-
lexicon:14.-
macintosh:14.-
metaphorical:14.-
monastic:14.5
mozzarella:14.-
multilateral:14.-
namesake:14.-
nominally:14.-
normative:14.-
objectivity:14.-
palliative:14.-
patchwork:14.-
pesky:14.-
plenary:14.-
privatisation:14.-
pullman:14.-
purgatory:14.-
rationality:14.-
scant:14.-
sedimentary:14.-
semblance:14.-
shockingly:14.-
snug:14.-
solstice:14.-
sparsely:14.-
sterilization:14.-
subdivided:14.-
susceptibility:14.-
syphilis:14.-
tactile:14.3
thermodynamics:14.-
unfriendly:14.2
unlicensed:14.-
unproductive:14.-
whence:14.-
whimsical:14.-
outfielder:14.- outfielders
assemblage:14.- assemblages
rescuer:14.- rescuers
freedman:14.- freedmen
dislodge:14.4 dislodged dislodging
oppressor:14.- oppressors
ventilator:14.- ventilators
scion:14.- scions
snip:14.- snipped snips snipping
stabilise:14.5 stabilised stabilising
eulogy:14.- eulogies
decorator:14.- decorators
retriever:14.- retrievers
sliver:14.3 slivers
transsexual:14.- transsexuals
poacher:14.- poachers
synapse:14.- synapses
vapour:14.- vapours
offshoot:14.- offshoots
encampment:14.- encampments
overseer:14.4 overseers
meteorologist:14.- meteorologists
internalize:14.- internalized internalizing
technologist:14.- technologists
defuse:14.- defused defusing
ruff:14.- ruffed
shunt:14.- shunted shunting
albino:14.- albinos
paragon:14.- paragons
thoroughbred:14.- thoroughbreds
leek:14.3 leeks
trinket:14.- trinkets
scone:14.- scones
gripe:14.- gripes griping
sneer:14.3 sneering sneered sneers
restock:14.- restocking restocked
dieter:14.- dieters
worksheet:14.- worksheets
pulley:14.- pulleys
colliery:14.- collieries
nappy:14.- nappies
deformity:14.- deformities
neurotransmitter:14.- neurotransmitters
thatch:14.- thatched
scavenge:14.- scavenging scavenged
catchment:14.- catchments
swab:14.- swabs swabbed
melodrama:14.- melodramas
bib:14.- bibs
gatherer:14.- gatherers
swatch:14.- swatches
snapper:14.- snappers
catalyze:14.- catalyzed catalyzes catalyzing
mangle:14.5 mangled mangling
legitimize:14.- legitimized legitimizing legitimizes
breather:14.- breathers
racetrack:14.- racetracks
lacquer:14.- lacquered lacquers
pecan:14.- pecans
accordion:14.-
aeronautical:14.-
alimony:14.-
anthropological:14.5
anxiously:14.2
atonement:14.-
auspicious:14.-
baseless:14.-
blackness:14.-
boyhood:14.-
campsite:14.2
chronically:14.-
coherence:14.3
crucifixion:14.-
cursor:14.3
diaphragm:14.-
diminutive:14.-
doubtless:14.-
emphatic:14.-
foyer:14.-
fuselage:14.-
gait:14.-
genitalia:14.-
gravely:14.-
heyday:14.-
illogical:14.-
illuminati:14.-
incapacitated:14.-
incoherent:14.-
indulgent:14.3
inert:14.3
irradiation:14.-
irritable:14.-
leviathan:14.-
lonesome:14.-
lukewarm:14.-
lumbar:14.-
miniseries:14.-
mismanagement:14.-
motley:14.4
multiculturalism:14.-
oftentimes:14.-
orthopedic:14.-
overcrowded:14.-
penultimate:14.-
peppermint:14.-
piety:14.2
placenta:14.-
pleasurable:14.4
resumption:14.-
retrograde:14.-
reunification:14.2
romantically:14.-
salmonella:14.-
sceptical:14.-
standardization:14.-
stardom:14.-
steamy:14.-
symptomatic:14.4
tonal:14.-
ultrasonic:14.-
unlawfully:14.-
unwise:14.3
watchful:14.-
wayward:14.5
workmanship:14.-
vanquish:14.- vanquished
mope:14.- moped moping mopeds
dugout:14.- dugouts
tensor:14.- tensors
warlock:14.- warlocks
pacemaker:14.- pacemakers
incubate:14.- incubated incubating
astound:14.- astounded astounds
extort:14.- extorted extorting
gush:14.4 gushed gushes
encroach:14.- encroaching encroached
basalt:14.- basalts
anvil:14.- anvils
pusher:14.- pushers
digitize:14.- digitized digitizing
foal:14.- foals foaled
squirm:14.5 squirming squirmed
odour:14.- odours
photocopy:14.2 photocopies photocopying photocopied
cleaver:14.- cleavers
irrigate:14.- irrigated irrigating
crucifix:14.- crucifixes
capillary:14.- capillaries
scrabble:14.- scrabbling
deadlock:14.- deadlocked
fractal:14.- fractals
mangrove:14.- mangroves
mobster:14.- mobsters
tribulation:14.- tribulations
abrasion:14.- abrasions
flail:14.- flailing flails
snorkel:14.- snorkeling snorkelling
swoon:14.- swooning swooned
constrain:14.- constraining constrains
whiten:14.- whitening whitened
assessor:14.- assessors
appendage:14.- appendages
herbicide:14.- herbicides
bleacher:14.- bleachers
thrower:14.- throwers
welder:14.- welders
inlay:14.- inlaid inlays
ailing:14.-
aloft:14.-
amalgamation:14.-
archdiocese:14.-
basilica:14.-
beset:14.-
bitchy:14.-
chivalry:14.-
civilised:14.-
credence:14.-
crossfire:14.-
currie:14.-
dreary:14.-
erroneously:14.-
evaporation:14.-
gallows:14.-
haiku:14.-
henceforth:14.-
heterogeneous:14.-
housework:14.2
indignation:14.-
jive:14.-
keenly:14.-
mackerel:14.-
metaphysics:14.-
meticulously:14.5
momentary:14.3
moratorium:14.-
morgue:14.-
nascent:14.5
neurotic:14.-
octane:14.-
postmodern:14.-
prudence:14.-
prudential:14.-
purposefully:14.-
radiotherapy:14.-
rationally:14.-
remedial:14.4
repressive:14.-
resourceful:14.-
sexton:14.-
silverware:14.3
slimy:14.-
specter:14.-
statehood:14.-
strewn:14.-
suspiciously:14.3
tact:14.4
taxonomy:14.-
tirelessly:14.-
tiresome:14.3
tundra:14.-
uncompromising:14.-
unmistakable:14.3
unruly:14.-
veal:14.-
venomous:14.5
viceroy:14.-
willful:14.-
zeta:14.-
vane:14.- vanes
snooze:14.4 snoozing
annul:14.- annulled
skewer:14.- skewers skewered
assent:14.- assented
fissure:14.4 fissures
shoemaker:14.- shoemakers
mire:14.- mired
excitation:14.- excitations
archangel:14.- archangels
ointment:14.3 ointments
visor:14.- visors
delineate:14.- delineated delineating delineates
expendable:14.- expendables
guidebook:14.1 guidebooks
thoroughfare:14.- thoroughfares
amour:14.- amours
connoisseur:14.4 connoisseurs
outcrop:14.- outcrops
consignment:14.5 consignments
nix:14.- nixed
schism:14.- schisms
buccaneer:14.5 buccaneers
fixate:14.- fixated fixating
meld:14.- melding melded melds
arbiter:14.- arbiters
technicality:14.- technicalities
imbue:14.- imbued imbues
unmask:14.- unmasked unmasking
pressurize:14.5 pressurized
hindrance:14.5 hindrances
geriatric:14.- geriatrics
bulldozer:14.- bulldozers
postponement:14.- postponements
whittle:14.- whittled whittling
prophesy:14.- prophesied prophesies
tarp:14.- tarps
splurge:14.- splurging splurged
cutout:14.- cutouts
irk:14.- irked irks
equinox:14.- equinoxes
eggplant:14.- eggplants
substation:14.- substations
injector:14.- injectors
beget:14.- begotten begets
borderland:14.- borderlands
microprocessor:14.- microprocessors
mountaineer:14.4 mountaineers
sedate:14.4 sedated
stingray:14.- stingrays
supplant:14.- supplanted supplanting
pheromone:14.- pheromones
punctuate:14.- punctuated
botanist:14.- botanists
blip:14.- blips
turban:14.- turbans
emulator:14.- emulators
finalise:14.- finalised finalising
dissection:14.4 dissections
ventilate:14.4 ventilated ventilating
carnivore:14.- carnivores
wristband:14.- wristbands
abnormally:14.3
bluntly:14.-
cardiology:14.-
cellulose:14.-
choreographed:14.-
circuitry:14.3
commendable:14.-
competitively:14.-
comptroller:14.-
conventionally:14.-
cystic:14.-
dainty:14.-
deliverance:14.-
destitute:14.-
dexterity:14.-
eczema:14.-
emphatically:14.3
equine:14.-
exclusivity:14.-
feisty:14.-
fink:14.-
foothold:14.-
fraternal:14.-
ghastly:14.-
gratifying:14.-
hairline:14.-
heiress:14.-
impenetrable:14.-
inconceivable:14.-
industrialization:14.-
lancet:14.-
landfall:14.-
limerick:14.-
mimicking:14.-
minimally:14.-
mysticism:14.-
nauseous:14.-
nimble:14.-
objectionable:14.-
obtainable:14.-
oncoming:14.-
opportunistic:14.-
outlandish:14.-
outlying:14.-
pedagogical:14.-
penchant:14.-
planar:14.-
polygamy:14.-
primordial:14.-
pubic:14.-
purposeful:14.3
quorum:14.-
revue:14.-
rioters:14.-
sidebar:14.-
southward:14.3
squeaky:14.-
thence:14.-
thyme:14.-
trashy:14.-
trimester:14.-
unfaithful:14.-
unholy:14.-
unregulated:14.-
unscrupulous:14.-
unwittingly:14.-
verbatim:14.5
willfully:14.-
mallet:14.- mallets
postcode:14.- postcodes
crepe:14.- crepes
incarnate:14.- incarnated
watercolour:14.- watercolours
hernia:14.- hernias
doze:14.2 dozing dozed
disuse:14.- disused
sympathizer:14.- sympathizers
denier:14.- deniers
islet:14.- islets
reproach:14.5 reproaches reproached
rile:14.- riled riles
opine:14.- opined opines opining
turnip:14.- turnips
jeweler:14.3 jewelers
stilt:14.- stilts stilted
repaint:14.3 repainted repainting
extrapolate:14.- extrapolated extrapolating
practicality:14.3 practicalities
whimper:14.- whimpering whimpers whimpered
repeater:14.- repeaters
hypnotize:14.- hypnotized hypnotizing
fryer:14.- fryers
sailboat:14.- sailboats
marinate:14.- marinated marinating
catchphrase:14.- catchphrases
mailer:14.- mailers
proliferate:14.4 proliferated proliferating
mouthful:14.- mouthfuls
fowl:14.- fowls
adrift:14.-
aegis:14.-
aloe:14.-
amphibious:14.-
ancillary:14.-
antiquated:14.4
ascot:14.-
averse:14.5
celebratory:14.-
childless:14.-
colossus:14.-
conductive:14.-
congregational:14.-
cortical:14.-
cremation:14.-
devolution:14.-
egalitarian:14.5
endocrine:14.-
excitedly:14.2
excruciating:14.-
fateful:14.-
flak:14.-
flamboyant:14.-
foolishness:14.-
fuzz:14.-
gout:14.5
hepatic:14.-
hertz:14.-
homegrown:14.-
impala:14.-
incognito:14.-
indestructible:14.-
innocuous:14.-
insofar:14.-
intrinsically:14.5
jest:14.-
lambda:14.-
leaky:14.-
libido:14.-
lynx:14.-
mainline:14.-
marketable:14.-
masterful:14.-
maximal:14.-
modestly:14.-
moniker:14.-
mythological:14.4
nave:14.-
needlessly:14.-
nonviolent:14.-
palatable:14.5
pompous:14.-
regenerative:14.-
repatriation:14.-
requiem:14.-
scrappy:14.-
serpentine:14.-
slough:14.-
stylized:14.-
surgically:14.-
thirdly:14.3
transferable:14.-
transpired:14.-
tumultuous:14.-
unclean:14.-
unequivocally:14.5
unitary:14.-
ventral:14.-
whiplash:14.-
woodworking:14.-
xenophobia:14.-
xenophobic:14.-
promulgate:14.- promulgated
schoolteacher:14.2 schoolteachers
stencil:14.- stencils stenciled
gnaw:14.4 gnawing gnawed
underlie:14.- underlies underlay
millisecond:14.- milliseconds
passageway:14.- passageways
jackal:14.- jackals
descriptor:14.- descriptors
moisturizer:14.- moisturizers
scuttle:14.- scuttled scuttling
eraser:14.- erasers
possum:14.- possums
slaughterhouse:14.- slaughterhouses
consign:14.5 consigned consigning
conundrum:14.- conundrums
personify:14.3 personified personifies
lancer:14.- lancers
matron:14.- matrons
garter:14.- garters
nutritionist:14.- nutritionists
stinger:14.- stingers
reinstall:14.- reinstalled reinstalling
snowboard:14.2 snowboards
mainframe:14.- mainframes
chieftain:14.- chieftains
airlift:14.- airlifted
epithet:14.- epithets
rampart:14.- ramparts
pantomime:14.- pantomimes
engender:14.5 engendered engenders engendering
bluebird:14.- bluebirds
condor:14.- condors
jumble:14.- jumbled
speculator:14.- speculators
curd:14.- curds
raze:14.- razed razing
exude:14.5 exudes exuded exuding
enumerate:14.- enumerated enumerates enumerating
enchantment:14.- enchantments
behemoth:14.- behemoths
bossy:14.3 bossier
obscenity:14.- obscenities
cinder:14.- cinders
entanglement:14.- entanglements
newlywed:14.- newlyweds
procrastinate:14.- procrastinating procrastinated
throng:14.- throngs thronged
underwriter:14.- underwriters
ley:14.- leys
hag:14.- hags
eatery:14.- eateries
eschew:14.- eschewed eschewing eschews
chalice:14.- chalices
czar:14.- czars
oddity:14.4 oddities
vandalize:14.5 vandalized vandalizing
mobilise:14.- mobilised mobilising
squabble:14.- squabbling squabbles
swath:14.- swaths
defection:14.- defections
gecko:14.- geckos
tuner:14.- tuners
tenement:14.- tenements
acreage:14.5
aquaculture:14.-
arrears:14.-
asymmetrical:14.-
bacterium:14.-
bigoted:14.-
bonanza:14.-
compendium:14.-
complacency:14.-
confessional:14.-
contentment:14.-
convoluted:14.4
counterproductive:14.5
cremated:14.-
defenseless:14.-
defiantly:14.-
delicately:14.3
desist:14.-
diffraction:14.-
dilapidated:14.-
dismissive:14.-
doable:14.-
doorbell:14.-
eastbound:14.-
emir:14.-
fearsome:14.3
fertilization:14.-
fervor:14.-
fiduciary:14.-
flax:14.3
fractional:14.-
heartwarming:14.3
holographic:14.-
importation:14.-
inactivity:14.-
incendiary:14.-
individualized:14.-
insistent:14.-
intelligently:14.-
intermittently:14.-
leisurely:14.3
liturgical:14.-
materialism:14.5
meager:14.5
morn:14.-
motherland:14.2
narcissism:14.-
observant:14.-
overcast:14.-
overcrowding:14.-
parochial:14.5
perplexed:14.-
persistently:14.-
plankton:14.-
respiration:14.3
rump:14.-
secondhand:14.-
smog:14.-
somber:14.4
splendor:14.-
springtime:14.-
standstill:14.3
teeny:14.-
thoracic:14.-
unannounced:14.-
undivided:14.-
unsatisfactory:14.3
unskilled:14.-
unwritten:14.-
utilitarian:14.5
vehicular:14.-
weightlifting:14.-
whey:14.-
willpower:14.-
woolly:14.-
appraise:14.- appraised appraising
sieve:14.- sieves
pomegranate:14.- pomegranates
rekindle:14.- rekindled rekindling
atrophy:14.- atrophied
formalize:14.- formalized formalizing
swivel:14.5 swivels
sphinx:14.- sphinxes
goaltender:14.- goaltenders
deuce:14.- deuces
croissant:14.- croissants
trombone:14.- trombones
blackbird:14.- blackbirds
aqueduct:14.- aqueducts
mutt:14.- mutts
separator:14.- separators
actuator:14.- actuators
metastasis:14.- metastases
legume:14.- legumes
vamp:14.- vamps
sable:14.- sables
wheeze:14.5 wheezing wheezes
scorecard:14.- scorecards
collie:14.- collies
docket:14.- dockets
huntsman:14.- huntsmen
frill:14.- frills frilled
collate:14.- collated collating
amputate:14.- amputated
prioritise:14.- prioritised prioritising
caddy:14.- caddies
sawmill:14.- sawmills
deplete:14.- depleting depletes
walrus:14.- walruses
recast:14.- recasting
apparition:14.- apparitions
moisturize:14.- moisturizing moisturized
creak:14.- creaking creaks
languish:14.- languishing languished
bootstrap:14.- bootstraps bootstrapping
acquittal:14.-
acupuncture:14.-
boundless:14.-
bunting:14.-
cabal:14.-
causeway:14.-
coinage:14.-
decadent:14.-
demoted:14.-
depraved:14.5
detectable:14.-
discreetly:14.-
emulation:14.5
enshrined:14.-
escrow:14.-
evasive:14.-
fervent:14.-
fiberglass:14.-
flavoured:14.-
forfeiture:14.5
fruitless:14.-
fussy:14.-
genealogical:14.-
gnu:14.-
graciously:14.-
headway:14.-
hearsay:14.-
hutch:14.-
idyllic:14.-
impossibility:14.3
impotent:14.-
inconsiderate:14.-
insatiable:14.-
instinctive:14.4
interpretive:14.-
intrepid:14.-
intuitively:14.4
khaki:14.-
magneto:14.-
mannered:14.-
merciless:14.-
monochrome:14.-
mortuary:14.-
muffled:14.-
nationalistic:14.-
nervousness:14.2
nutmeg:14.-
obstetrics:14.-
obtuse:14.-
penicillin:14.3
proportionate:14.-
radiance:14.-
reciprocity:14.-
saltwater:14.-
sanctity:14.4
scrimmage:14.-
seaboard:14.-
sedition:14.-
shoddy:14.-
sleazy:14.-
squishy:14.-
stalemate:14.-
stave:14.-
supremely:14.-
tarmac:14.-
tenacious:14.5
tireless:14.-
toothed:14.-
unconsciously:14.-
undated:14.-
undefined:14.-
urbanization:14.-
victimized:14.-
westerly:14.-
vixen:14.- vixens
sweeper:14.- sweepers
husk:14.- husks
impound:14.- impounded impounding
wallow:14.5 wallowing
receivable:14.- receivables
fizz:14.- fizzing
euphemism:14.5 euphemisms
brahmin:14.- brahmins
vignette:14.- vignettes
whirlpool:14.- whirlpools
facsimile:14.5 facsimiles
peruse:14.- perusing perused
conservationist:14.- conservationists
simplification:14.3 simplifications
yap:14.- yapping
airship:14.- airships
emissary:14.- emissaries
confiscation:14.- confiscations
hillbilly:14.- hillbillies
deserter:14.- deserters
depress:14.- depresses
harlequin:14.- harlequins
outlive:14.3 outlived
jester:14.- jesters
overpass:14.- overpasses
workday:14.- workdays
copycat:14.- copycats
steppe:14.- steppes
dandelion:14.3 dandelions
reevaluate:14.- reevaluated reevaluating
transducer:14.- transducers
harvester:14.- harvesters
backtrack:14.- backtracking backtracked
racehorse:14.- racehorses
squatter:14.- squatters
mullet:14.- mullets
solver:14.- solvers
pretender:14.- pretenders
habitation:14.5 habitations
caveman:14.- cavemen
lurch:14.- lurched lurching
priestess:14.- priestesses
bumblebee:14.- bumblebees
destruct:14.- destructing destructed
sputter:14.- sputtering sputtered
condiment:14.- condiments
lubricate:14.- lubricated lubricating
marksman:14.- marksmen
originator:14.- originators
stork:14.- storks
predispose:14.- predisposed predisposing predisposes
loin:14.- loins
cote:14.- cotes
marten:14.- martens
secede:14.- seceded seceding
propellant:14.- propellants
tableau:14.- tableaux
reassign:14.- reassigned
barrio:14.- barrios
longhorn:14.- longhorns
radish:14.- radishes
retrain:14.- retraining retrained
alphabetically:14.-
apprehensive:14.4
authorisation:14.-
boggling:14.-
bourgeoisie:14.-
categorically:14.-
cathode:14.-
civility:14.-
complicity:14.-
confetti:14.-
confrontational:14.5
consequential:14.-
contagion:14.5
crock:14.-
daybreak:14.-
desolation:14.3
devious:14.-
dislocated:14.-
dynamically:14.4
evocative:14.-
faintly:14.-
fullness:14.-
gentrification:14.-
gingerbread:14.-
gosling:14.-
incessant:14.-
incurable:14.3
innumerable:14.-
insular:14.5
insurmountable:14.-
inundated:14.-
ionization:14.-
juncture:14.-
magnetism:14.4
methodological:14.5
middleweight:14.-
multilingual:14.-
nourishment:14.3
olfactory:14.-
organically:14.-
petrified:14.3
photosynthesis:14.-
piccolo:14.-
prickly:14.-
priory:14.-
puss:14.-
quintessential:14.-
regularity:14.-
resounding:14.5
secularism:14.-
servitude:14.-
showbiz:14.3
sickly:14.-
snooker:14.-
solemnly:14.-
stingy:14.3
stuffy:14.4
subversion:14.-
sufficiency:14.-
tasteless:14.2
terminally:14.-
ticker:14.-
tiff:14.-
truncated:14.-
trusty:14.3
unconfirmed:14.-
undetected:14.-
uniformity:14.4
unjustified:14.-
unregistered:14.-
untrained:14.-
vigor:14.3
wobbly:14.-
yew:14.-
zoological:14.-
seaport:14.- seaports
businesswoman:14.1 businesswomen
pasty:14.- pasties
burp:14.- burping burps
appraiser:14.- appraisers
dependant:14.- dependants
tangerine:14.- tangerines
trotter:14.- trotters
pooch:14.- pooches
fester:14.- festering
conscript:14.- conscripts conscripted
emporium:14.- emporia
dike:14.- dikes
tradesman:14.- tradesmen
undertone:14.- undertones
jurist:14.- jurists
disjoint:14.- disjointed
mitten:14.- mittens
crumple:14.- crumpled
eunuch:14.- eunuchs
piglet:14.- piglets
stagnate:14.- stagnated stagnating
exertion:14.- exertions
imbecile:14.- imbeciles
inhaler:14.- inhalers
precept:14.- precepts
disembark:14.- disembarked disembarking
councilor:14.- councilors
waveform:14.- waveforms
permutation:14.- permutations
reactivate:14.- reactivated reactivating
abate:14.- abated abating
boardroom:14.- boardrooms
invocation:14.- invocations
sicken:14.- sickened sickens
defile:14.- defiled defiling
atone:14.- atoned atoning
edifice:14.5 edifices
bogey:14.- bogeys
motivator:14.- motivators
monetize:14.- monetizing monetized
playmate:14.3 playmates
nettle:14.- nettles
agar:14.-
anarchism:14.-
antagonistic:14.-
belated:14.-
betterment:14.-
birthright:14.-
blackboard:14.1
cleanly:14.4
colorless:14.-
concave:14.-
consequent:14.-
diarrhoea:14.3
disintegration:14.-
dissonance:14.-
duress:14.-
dyslexia:14.-
earthy:14.-
embezzlement:14.-
enforceable:14.-
erotica:14.-
eventful:14.-
fanatical:14.-
fantastically:14.3
fluency:14.3
fructose:14.-
galvanized:14.-
geophysical:14.-
illustrative:14.-
inappropriately:14.-
incandescent:14.-
indistinct:14.-
infallible:14.5
jukebox:14.-
kerosene:14.3
likeable:14.-
magenta:14.-
methodical:14.4
monogram:14.-
moray:14.-
mythic:14.-
nanotechnology:14.-
outwardly:14.3
papacy:14.-
pied:14.-
populism:14.-
sandbox:14.-
shag:14.-
socialization:14.4
soot:14.-
sparingly:14.-
spectacularly:15.-
stylus:15.-
successively:15.-
sumptuous:15.-
tenuous:15.-
topographic:15.-
tranquility:15.4
umbilical:15.-
unhinged:15.-
uninterested:15.2
uterine:15.-
whereupon:15.-
rattlesnake:15.- rattlesnakes
clamor:15.- clamoring
offload:15.- offloading offloaded
intricacy:15.- intricacies
unblock:15.- unblocked unblocking
shearer:15.- shearers
shredder:15.- shredders
fjord:15.- fjords
dislocation:15.- dislocations
receptacle:15.- receptacles
indenture:15.- indentured
twine:15.- twining
freshen:15.- freshening freshened
invigorate:15.- invigorating invigorated
checkup:15.- checkups
preheat:15.- preheated
fatten:15.- fattening fattened
politicize:15.- politicized politicizing
reestablish:15.- reestablished reestablishing
sundown:15.- sundowns
redraw:15.- redrawn redrawing
scrapbook:15.- scrapbooks
undervalue:15.- undervalued
filibuster:15.- filibustering filibusters
minefield:15.5 minefields
handicraft:15.3 handicrafts
juxtaposition:15.- juxtapositions
outrun:15.- outran
centrifuge:15.- centrifuges centrifuged
toenail:15.3 toenails
optimise:15.- optimised optimising
guerilla:15.- guerillas
concoct:15.- concocted concocting
urchin:15.- urchins
concubine:15.- concubines
confidant:15.- confidants
chasm:15.- chasms
stairwell:15.- stairwells
oscillate:15.- oscillating oscillates
buzzard:15.5 buzzards
vaporize:15.- vaporized vaporizing vaporizes
subsidise:15.- subsidised subsidising
jot:15.- jotted jotting
lackey:15.- lackeys
chipmunk:15.- chipmunks
lavatory:15.4 lavatories
eavesdrop:15.- eavesdropping
interviewee:15.2 interviewees
chiropractor:15.- chiropractors
hijacker:15.- hijackers
overtone:15.- overtones
cardiologist:15.- cardiologists
progenitor:15.- progenitors
pester:15.- pestering pestered
musketeer:15.- musketeers
kilt:15.- kilts
sop:15.- sops sopping
abridged:15.-
acacia:15.-
ambivalent:15.-
amethyst:15.-
berserk:15.-
bovine:15.-
braille:15.-
candlelight:15.-
cannibalism:15.-
cervix:15.-
cheery:15.-
coloration:15.-
connective:15.-
crusty:15.-
cumin:15.-
cutlery:15.-
deciduous:15.-
degenerative:15.-
dissimilar:15.-
distillation:15.5
drab:15.-
enmity:15.-
eucalyptus:15.-
exorbitant:15.-
experimentally:15.-
fecal:15.-
flagrant:15.-
foreplay:15.-
garb:15.-
glaucoma:15.-
granular:15.-
greenish:15.-
headless:15.-
hibernation:15.4
hula:15.-
implantation:15.-
inanimate:15.3
inexplicably:15.4
infield:15.-
intermission:15.2
irreplaceable:15.-
meaty:15.-
mutton:15.3
numeric:15.-
passively:15.-
perforated:15.-
placid:15.4
pox:15.-
principled:15.-
progesterone:15.-
rabble:15.-
redeemer:15.-
refreshments:15.2
rhapsody:15.-
rhea:15.-
ruddy:15.-
saucepan:15.2
sepsis:15.-
sharpness:15.-
skydiving:15.-
snappy:15.-
solitaire:15.-
sportsmanship:15.2
sweetly:15.-
typography:15.-
unauthorised:15.3
uncensored:15.-
unforgivable:15.-
uninhabited:15.-
untenable:15.-
unwavering:15.4
usability:15.-
veritable:15.5
xerox:15.-
yoghurt:15.0
extradite:15.- extradited
cackle:15.- cackling cackled cackles
surmise:15.- surmised surmises
symbolise:15.- symbolises symbolised symbolising
lathe:15.- lathes
abduct:15.- abducting abducts
baboon:15.- baboons
franchisee:15.- franchisees
drifter:15.- drifters
bushel:15.- bushels
cation:15.- cations
supercharge:15.- supercharged supercharging
pacify:15.- pacified pacifying
wrack:15.5 wracking wracked
foretell:15.- foretold foretells
dramatist:15.4 dramatists
chastise:15.- chastised chastising
cornea:15.- corneas
juxtapose:15.- juxtaposed juxtaposing juxtaposes
papyrus:15.- papyri
brash:15.- brasher
skylight:15.- skylights
launder:15.- laundered
disassemble:15.- disassembled disassembling
repellent:15.- repellents
plumb:15.- plumbed
arrowhead:15.- arrowheads
crevice:15.- crevices
remittance:15.5 remittances
reassess:15.- reassessed reassessing
gondola:15.- gondolas
inflection:15.- inflections
kingfisher:15.- kingfishers
preoccupation:15.5 preoccupations
conceptualize:15.- conceptualized conceptualizing
slingshot:15.- slingshots
bawl:15.- bawling bawled
elucidate:15.- elucidated elucidating
redevelop:15.- redeveloped redeveloping
fairground:15.- fairgrounds
millimetre:15.3 millimetres
abject:15.5
actionable:15.-
afield:15.-
amazement:15.3
austere:15.5
authoritarianism:15.-
awkwardness:15.-
backpacking:15.2
blissful:15.-
coven:15.-
criminology:15.-
disorganized:15.3
doggie:15.-
earmarked:15.-
ecumenical:15.-
electrification:15.-
encased:15.-
episodic:15.-
expiry:15.-
faithfulness:15.-
femur:15.-
foxy:15.-
gelatin:15.-
gestation:15.-
guillotine:15.-
gusto:15.4
hippy:15.-
indiscriminate:15.-
individualism:15.5
infernal:15.5
infrequently:15.-
leprosy:15.-
lisp:15.-
militarily:15.-
molasses:15.-
monolithic:15.-
mystique:15.5
nefarious:15.-
outbound:15.-
overalls:15.4
peacetime:15.-
pita:15.-
portage:15.-
positional:15.-
predictably:15.-
progeny:15.-
pushy:15.-
racecourse:15.-
rainwater:15.-
regimental:15.-
rigorously:15.-
savory:15.-
silvery:15.-
soreness:15.-
starfish:15.-
superbly:15.-
superfluous:15.5
synchronous:15.-
tasteful:15.-
telemetry:15.-
transcendental:15.-
travesty:15.-
uncomfortably:15.3
undiscovered:15.-
unisex:15.-
vengeful:15.-
whatnot:15.-
whiteness:15.-
wicker:15.-
mausoleum:15.3 mausoleums
emulsion:15.- emulsions
foreclose:15.- foreclosed
caliph:15.- caliphs
journeyman:15.- journeymen
paralyse:15.2 paralysed paralysing
machinist:15.- machinists
bugle:15.- bugles
onlooker:15.- onlookers
smut:15.- smuts
leper:15.- lepers
levee:15.- levees
scab:15.- scabs
abolitionist:15.- abolitionists
unzip:15.- unzipped unzips unzipping
manipulator:15.- manipulators
tumbler:15.- tumblers
faze:15.- fazed
damsel:15.- damsels
hinterland:15.- hinterlands
eccentricity:15.5 eccentricities
astrologer:15.- astrologers
spotter:15.- spotters
cleat:15.- cleats
denture:15.- dentures
pronouncement:15.- pronouncements
deface:15.- defaced defacing
enhancer:15.- enhancers
principality:15.- principalities
cheekbone:15.- cheekbones
smelter:15.- smelters
misogynist:15.- misogynists
inadequacy:15.- inadequacies
dram:15.- drams
exorcist:15.5 exorcists
teem:15.5 teeming
fertiliser:15.- fertilisers
courtier:15.- courtiers
scurry:15.- scurrying scurried
balk:15.- balked balks
anaesthetic:15.- anaesthetics
geyser:15.- geysers
disenfranchise:15.- disenfranchised
orator:15.3 orators
synthesizer:15.- synthesizers
outlay:15.- outlays
typeface:15.- typefaces
frisk:15.- frisked
salamander:15.- salamanders
microchip:15.- microchips
placard:15.- placards
swindle:15.- swindled swindling
pennant:15.- pennants
dismember:15.- dismembered dismembering
eon:15.- eons
kickback:15.- kickbacks
firecracker:15.- firecrackers
traditionalist:15.- traditionalists
deride:15.- derided deriding
modernise:15.3 modernised modernising
aback:15.-
adrenal:15.-
aloof:15.-
apologetic:15.-
arcane:15.5
astrophysics:15.-
barbershop:15.3
behest:15.5
blackened:15.-
bookkeeping:15.-
bronco:15.-
classically:15.-
conscription:15.-
cranial:15.-
cyberspace:15.3
deterrence:15.-
distasteful:15.-
duvet:15.2
ephemeral:15.5
extracurricular:15.5
faraway:15.2
fleshy:15.-
humanism:15.-
incomparable:15.-
infrequent:15.-
ingestion:15.-
internment:15.-
juggernaut:15.-
lackluster:15.4
largo:15.-
lint:15.-
livid:15.-
luscious:15.-
manger:15.-
materialistic:15.5
maturation:15.-
mica:15.-
minuscule:15.-
misspelled:15.-
molestation:15.-
mush:15.-
navigational:15.-
normalization:15.-
onus:15.-
onyx:15.-
osteoporosis:15.-
outwards:15.-
perceptive:15.4
precautionary:15.-
purportedly:15.-
rayon:15.-
recklessly:15.-
regionally:15.-
reinstatement:15.-
rigidity:15.-
riveting:15.4
rosewood:15.-
senile:15.-
sleigh:15.-
slush:15.-
softness:15.3
sordid:15.-
springboard:15.-
storied:15.-
sultry:15.-
sustenance:15.-
tearful:15.-
toolbox:15.-
underdeveloped:15.-
undisturbed:15.-
unhelpful:15.3
uninformed:15.-
unkind:15.3
unresponsive:15.-
unscathed:15.-
unsupported:15.-
wayside:15.4
whitish:15.-
zealous:15.-
misbehave:15.- misbehaving misbehaved
jut:15.- jutting juts
javelin:15.- javelins
mulch:15.- mulching
inquisitor:15.- inquisitors
governorship:15.- governorships
divider:15.- dividers
paratrooper:15.3 paratroopers
orangutan:15.- orangutans
peeve:15.- peeves
prowl:15.4 prowling
glyph:15.- glyphs
pylon:15.- pylons
requisition:15.5 requisitioned requisitions
harbinger:15.- harbingers
imposter:15.- imposters
polity:15.3 polities
sulfide:15.- sulfides
grandstand:15.- grandstands
motorcyclist:15.- motorcyclists
crustacean:15.- crustaceans
putter:15.- putters
teapot:15.- teapots
declassify:15.- declassified
knoll:15.- knolls
demoralize:15.- demoralized demoralizing
socialise:15.3 socialising socialised
effigy:15.- effigies
utterance:15.- utterances
reconfigure:15.- reconfigured reconfiguring
idolize:15.3 idolized idolizes idolizing
perversion:15.- perversions
slog:15.- slogging
salami:15.- salamis
exorcism:15.5 exorcisms
swish:15.- swishing
speckle:15.- speckled speckles
trill:15.- trilling trills
admonish:15.- admonished admonishing admonishes
recitation:15.5 recitations
stent:15.- stents
athleticism:15.5
baritone:15.-
buoyant:15.-
bushy:15.-
bustle:15.3
caloric:15.-
captaincy:15.-
carbide:15.-
carmine:15.-
chairmanship:15.-
chardonnay:15.-
checkmate:15.-
cheerfully:15.3
coercive:15.-
commercialization:15.-
conclusively:15.-
conduction:15.-
consumerism:15.-
cosmology:15.-
deafening:15.-
faceless:15.-
fatherland:15.-
federalism:15.-
fey:15.-
figuratively:15.5
fragility:15.-
frigid:15.-
gory:15.-
granola:15.-
graphically:15.3
gushing:15.4
hypothermia:15.-
impatience:15.-
indiscriminately:15.-
inquisitive:15.-
instructive:15.-
interlocking:15.5
introspection:15.-
lard:15.-
leeway:15.-
lexical:15.-
meritorious:15.-
methanol:15.-
millet:15.-
misogynistic:15.-
mistreatment:15.-
mockingbird:15.-
nonsensical:15.-
noose:15.-
onshore:15.-
orthogonal:15.-
overkill:15.-
ovulation:15.-
pollination:15.-
postpartum:15.-
profusely:15.-
proletariat:15.-
quadratic:15.-
remover:15.-
repertory:15.4
sandman:15.-
senatorial:15.-
shoplifting:15.3
stillness:15.-
totality:15.-
ugliness:15.-
unaccompanied:15.-
uncontrollably:15.-
unduly:15.-
unsatisfied:15.-
vindictive:15.-
wrongfully:15.-
backwater:15.- backwaters
banshee:15.- banshees
palisade:15.- palisades
organist:15.- organists
recuperate:15.5 recuperating
snowstorm:15.2 snowstorms
tomahawk:15.- tomahawks
broadside:15.- broadsides
lichen:15.- lichens
fastener:15.- fasteners
douse:15.- doused dousing
beehive:15.- beehives
bongo:15.- bongos
spoonful:15.- spoonfuls
vestige:15.- vestiges
herder:15.- herders
delinquency:15.- delinquencies
cutback:15.- cutbacks
hawker:15.- hawkers
abdicate:15.- abdicated abdicating
dragoon:15.- dragoons
blurt:15.3 blurted blurts blurting
coalesce:15.- coalesced coalescing
lifesaver:15.- lifesavers
gazelle:15.- gazelles
reminiscence:15.- reminiscences
cower:15.- cowering cowered
spool:15.- spools
buttress:15.- buttresses buttressed
vilify:15.- vilified vilifying
dissenter:15.- dissenters
tartar:15.- tartars
allergen:15.- allergens
reassemble:15.- reassembled reassembling
idealist:15.- idealists
impale:15.- impaled impaling
troublemaker:15.- troublemakers
pistachio:15.- pistachios
counterattack:15.- counterattacks
goblet:15.- goblets
mourner:15.- mourners
billet:15.- billets billeted
propagandist:15.- propagandists
populate:15.- populating
regress:15.- regressed regressing
caterer:15.- caterers
toothpick:15.- toothpicks
toffee:15.- toffees
abhorrent:15.5
alder:15.-
allowable:15.-
amicable:15.-
amortization:15.-
anaconda:15.-
anaerobic:15.-
avoidable:15.-
caribou:15.-
carnal:15.-
carpentry:15.4
caustic:15.-
centrifugal:15.-
circadian:15.-
clemency:15.-
constabulary:15.-
darkly:15.-
deathbed:15.-
deceitful:15.-
demented:15.-
displeased:15.-
elated:15.5
elegantly:15.3
embroiled:15.-
equalizer:15.-
ergo:15.-
eugenics:15.-
exuberant:15.4
fanciful:15.4
fez:15.-
fulfilment:15.-
gibberish:15.-
grandiose:15.-
gummy:15.-
impossibly:15.-
impressively:15.-
inexperience:15.-
inferiority:15.-
inquirer:15.-
intently:15.-
intoxicating:15.-
lightness:15.-
lubrication:15.-
lustre:15.-
modernisation:15.3
mortified:15.-
motionless:15.2
navigable:15.-
nothingness:15.-
offensively:15.-
overjoyed:15.2
panty:15.-
paraphernalia:15.-
pessimism:15.-
polyethylene:15.-
posterity:15.5
posthumous:15.-
pragmatism:15.-
recognisable:15.4
recombination:15.-
reprehensible:15.-
republished:15.-
resentful:15.-
rhubarb:15.-
romanticism:15.-
scathing:15.4
serviceable:15.-
simplex:15.-
sociable:15.3
soundly:15.-
symbolically:15.-
talkative:15.2
thoughtfully:15.-
tyrannical:15.-
unusable:15.-
yonder:15.-
archivist:15.- archivists
ewe:15.4 ewes
pagoda:15.- pagodas
scoot:15.- scooted scooting
wile:15.- wiles
grapevine:15.- grapevines
cinematographer:15.5 cinematographers
excavator:15.- excavators
welt:15.- welts
wallaby:15.- wallabies
thud:15.- thudding
artichoke:15.- artichokes
pleat:15.- pleated pleats
reservist:15.- reservists
domicile:15.- domiciled
jogger:15.- joggers
porcupine:15.- porcupines
appellant:15.- appellants
refocus:15.- refocused refocusing
reinvest:15.- reinvested reinvesting
bloat:15.- bloating
atoll:15.- atolls
cynic:15.4 cynics
foodstuff:15.- foodstuffs
interconnection:15.- interconnections
renegotiate:15.- renegotiated renegotiating
retrace:15.4 retracing retraced
restate:15.- restated restating
fleck:15.- flecks flecked
frolic:15.5 frolicking frolics
glisten:15.- glistening
puree:15.- pureed
zigzag:15.- zigzagging zigzags
disinfect:15.- disinfected disinfecting
contraption:15.5 contraptions
woodpecker:15.- woodpeckers
enema:15.- enemas
stiletto:15.- stilettos
affront:15.- affronted
fen:15.- fens
cannonball:15.3 cannonballs
dahlia:15.- dahlias
laxative:15.- laxatives
resettle:15.- resettled resettling
kilowatt:15.- kilowatts
prosthesis:15.- prostheses
resonator:15.- resonators
antithesis:15.5
arable:15.-
bereavement:15.-
bionic:15.-
bottomless:15.-
comprehensively:15.-
confectionery:15.-
crass:15.-
deference:15.-
delirium:15.-
diabolical:15.-
disarray:15.-
disinformation:15.-
eloquently:15.-
fennel:15.-
fieldwork:15.-
flattery:15.4
foolishly:15.3
futility:15.-
hexagonal:15.-
hospitable:15.3
impasse:15.-
impotence:15.-
inescapable:15.-
likable:15.-
luster:15.-
madeira:15.-
mesmerizing:15.-
metaphorically:15.-
mousse:15.-
naught:15.-
obstructive:15.-
orientated:15.-
paprika:15.-
pathogenic:15.-
plasticity:15.-
playfully:15.-
procrastination:15.2
profane:15.-
putative:15.-
pyjamas:15.3
rectum:15.-
regressive:15.-
restorative:15.4
salinity:15.-
scrooge:15.3
silt:15.-
sisterhood:15.-
sodomy:15.-
solubility:15.-
spacey:15.-
spurious:15.5
substandard:15.-
sugarcane:15.-
talmud:15.-
tensile:15.-
tightness:15.-
toothless:15.-
vermin:15.5
wack:15.-
zucchini:15.-
superlative:15.1 superlatives
urinal:15.- urinals
expound:15.- expounded expounding expounds
pharisee:15.- pharisees
wince:15.- wincing winced
abscess:15.- abscesses
embolden:15.- emboldened
carnation:15.- carnations
perfectionist:15.- perfectionists
hilt:15.- hilts
encroachment:15.- encroachments
liberator:15.- liberators
anchovy:15.- anchovies
agitate:15.- agitating
backpacker:15.2 backpackers
reshuffle:15.- reshuffled reshuffling
unwrap:15.- unwrapped unwrapping
omelette:15.1 omelettes
workbook:15.- workbooks
surmount:15.- surmounted surmounting
subjugate:15.- subjugated subjugating
bequest:15.- bequests
daffodil:15.- daffodils
furrow:15.- furrowed furrows
writhe:15.- writhing writhed
confessor:15.- confessors
shamrock:15.- shamrocks
minstrel:15.- minstrels
hazelnut:15.- hazelnuts
warbler:15.- warblers
equalize:15.- equalized equalizing
overcharge:15.- overcharged overcharging
depressant:15.- depressants
marauder:15.- marauders
clatter:15.- clattering clattered
pervade:15.- pervades pervading pervaded
overdraft:15.4 overdrafts
aspirant:15.- aspirants
defector:15.- defectors
reconstitute:15.- reconstituted
laceration:15.- lacerations
fondle:15.- fondling fondled
tuber:15.- tubers
panhandle:15.- panhandling
subspace:15.- subspaces
cashew:15.- cashews
philistine:15.5 philistines
forklift:15.- forklifts
gunfight:15.- gunfights
seethe:15.- seething
constrict:15.- constricted constricting
hallucinate:15.- hallucinating hallucinated
abreast:15.-
absurdly:15.-
adage:15.-
airtight:15.-
altruistic:15.4
amalgamated:15.-
amorphous:15.5
arroyo:15.-
audacious:15.-
bayesian:15.-
boolean:15.-
buoyancy:15.-
buttermilk:15.-
cautionary:15.-
cayenne:15.-
clitoris:15.-
coincidental:15.-
coriander:15.-
crucially:15.-
cruelly:15.3
damnation:15.-
delirious:15.-
detractors:15.-
disconcerting:15.-
disingenuous:15.-
easterly:15.-
edema:15.-
elapsed:15.-
enterprising:15.4
expectant:15.-
flack:15.-
globalisation:15.-
impure:15.-
inexcusable:15.4
invisibility:15.-
knickers:15.-
liege:15.-
minster:15.5
mongering:15.-
monotonous:15.4
morbidity:15.-
multipurpose:15.-
muscat:15.-
naturalized:15.-
navel:15.-
northerly:15.-
obsidian:15.-
perky:15.-
polarizing:15.-
pomp:15.-
prohibitive:15.4
quotient:15.-
redness:15.-
reelected:15.-
sabbatical:15.-
sedation:15.-
shamelessly:15.-
tiller:15.-
topological:15.-
trickery:15.-
unending:15.-
unforgiving:15.-
unproven:15.-
rebuff:15.- rebuffed rebuffs
asymmetry:15.- asymmetries
nationalize:15.- nationalized nationalizing
cobbler:15.- cobblers
joystick:15.- joysticks
castrate:15.- castrated castrating
rickshaw:15.- rickshaws
bangle:15.- bangles
bulkhead:15.- bulkheads
bookmaker:15.- bookmakers
sortie:15.- sorties
carbine:15.- carbines
gourd:15.- gourds
familiarize:15.3 familiarized familiarizing
girder:15.- girders
haggle:15.4 haggling
jeweller:15.3 jewellers
trawl:15.- trawling
opportunist:15.- opportunists
brandish:15.5 brandishing brandished
reprieve:15.- reprieved
capitalise:15.- capitalised capitalising
concoction:15.- concoctions
hark:15.- harking harks
anode:15.- anodes
agitator:15.- agitators
embellishment:15.- embellishments
malign:15.- maligned
hexagon:15.- hexagons
supercomputer:15.- supercomputers
stiffen:15.4 stiffened stiffening
stigmatize:15.- stigmatized stigmatizing
airbrush:15.- airbrushed airbrushing
goad:15.- goaded goading
harpoon:15.- harpoons
handlebar:15.- handlebars
ozark:15.- ozarks
surfboard:15.- surfboards
hew:15.- hewn
electrocute:15.- electrocuted
insulator:15.- insulators
hibernate:15.4 hibernating
alkali:15.-
altruism:15.4
ambience:15.-
anomalous:15.-
birthing:15.-
chewy:15.-
childlike:15.-
communicative:15.3
conceivably:15.-
constitutionality:15.-
depository:15.-
diagonally:15.-
electrostatic:15.-
empathetic:15.-
enlistment:15.-
etymology:15.-
exasperated:15.-
federated:15.-
gratis:15.-
gratuitous:15.-
haggard:15.-
honeycomb:15.-
hopelessness:15.-
hubris:15.-
hysterically:15.5
idealized:15.-
idiosyncratic:15.5
impassioned:15.-
indemnity:15.-
melodramatic:15.-
metallurgy:15.-
mushy:15.-
ocular:15.-
oratory:15.-
origami:15.-
orthopaedic:15.-
paradoxically:15.5
pituitary:15.-
plumage:15.5
premeditated:15.-
proportionally:15.5
refreshment:15.-
retractable:15.-
retroactively:15.-
runny:15.-
sander:15.-
sarcastically:15.4
scepticism:15.-
seabed:15.-
senna:15.-
spotty:15.-
subconsciously:15.-
sycamore:15.-
tacit:15.5
takeout:15.-
taro:15.-
tonnage:15.-
typhoid:15.3
unclaimed:15.-
unofficially:15.-
unopened:15.-
untapped:15.-
upholstery:15.-
veracity:15.-
verifiable:15.-
viscous:15.-
vitally:15.-
windfall:15.-
swordsman:15.- swordsmen
froth:15.- frothing
chimera:15.- chimeras
disinfectant:15.- disinfectants
salvo:15.- salvos
grimace:15.- grimacing grimaced grimaces
repatriate:15.- repatriated
gash:15.- gashes
wretch:15.- wretches
dramatize:15.- dramatized dramatizes dramatizing
alpaca:15.- alpacas
sanctify:15.- sanctified sanctifying
doer:15.- doers
gloat:15.- gloating
scuffle:15.- scuffling scuffles
spender:15.- spenders
furlough:15.- furloughed furloughs
condenser:15.- condensers
alternator:15.- alternators
tassel:15.- tassels
wiretap:15.- wiretaps
spaniel:15.- spaniels
untie:15.3 untied
zealot:15.- zealots
hobble:15.- hobbled hobbling
outlast:15.- outlasted
wrest:15.- wrested wresting
phalanx:15.- phalanges
iguana:15.- iguanas
lapel:15.- lapels
orifice:15.- orifices
pansy:15.- pansies
megapixel:15.- megapixels
cloister:15.5 cloisters
axon:15.- axons
consumable:15.- consumables
ecologist:15.3 ecologists
refit:16.- refitted refitting
icebreaker:16.- icebreakers
placate:16.- placated placating
heuristic:16.- heuristics
liqueur:16.- liqueurs
splint:16.- splints
wrangle:16.4 wrangling
transact:16.- transacted transacting
tangy:16.- tangier
precondition:16.- preconditions
overstep:16.3 overstepped overstepping
romp:16.5 romping
peculiarity:16.- peculiarities
governess:16.- governesses
rummage:16.- rummaging rummaged
mannerism:16.- mannerisms
androgen:16.- androgens
logger:16.- loggers
ablaze:16.-
aerodynamics:16.-
amiss:16.-
archeological:16.-
audiovisual:16.-
awry:16.-
bogart:16.-
brainwashing:16.4
centralised:16.5
chiropractic:16.-
chopsticks:16.-
citizenry:16.-
colloquial:16.5
consecutively:16.-
controllable:16.-
decompression:16.-
deflation:16.-
denominational:16.-
dermatology:16.-
detachable:16.-
deterministic:16.-
disfigured:16.-
docile:16.4
doctrinal:16.-
dogmatic:16.-
dryness:16.-
embossed:16.-
expertly:16.-
facelift:16.-
farrow:16.-
flustered:16.-
friendliness:16.2
gaseous:16.-
grueling:16.-
guardianship:16.-
gypsum:16.-
heady:16.-
homesick:16.-
hotly:16.-
humanly:16.-
husbandry:16.-
hyperbole:16.3
hypothetically:16.-
ibuprofen:16.-
idly:16.-
immobile:16.-
irradiated:16.-
macabre:16.4
mackintosh:16.-
magnification:16.-
midwifery:16.5
milieu:16.5
moonshine:16.-
multitasking:16.-
naturalistic:16.-
nepotism:16.-
normality:16.-
oblong:16.-
operatic:16.-
ophthalmology:16.-
painstaking:16.5
pall:16.-
patchy:16.5
perceptual:16.-
politeness:16.3
promiscuous:16.-
resuscitation:16.5
revocation:16.-
scalar:16.-
schoolchildren:16.-
sensibly:16.-
sequestration:16.-
sledgehammer:16.-
smartly:16.-
splendour:16.-
steeply:16.-
subcontinent:16.3
symbiotic:16.-
tantamount:16.4
thereto:16.-
thermodynamic:16.-
thorny:16.-
unfulfilled:16.-
unjustly:16.3
unoccupied:16.4
venous:16.-
ventricular:16.-
viciously:16.4
vindication:16.5
wickedness:16.-
upstart:16.- upstarts
geezer:16.- geezers
mandible:16.- mandibles
unionize:16.- unionized
chafe:16.- chafing chafed
acrobat:16.- acrobats
tern:16.- terns
signer:16.- signers
daemon:16.- daemons
purist:16.- purists
reroute:16.- rerouted rerouting
impostor:16.- impostors
vagrant:16.- vagrants
relent:16.- relented
conformation:16.- conformations
decoder:16.- decoders
gynecologist:16.- gynecologists
denigrate:16.- denigrating denigrated
tonsil:16.- tonsils
violator:16.- violators
ricochet:16.- ricocheted ricocheting
achiever:16.- achievers
amputee:16.- amputees
lactate:16.- lactating
trailblazer:16.- trailblazers
chock:16.- chocked
scraper:16.- scrapers
rosette:16.- rosettes
timescale:16.- timescales
lyricist:16.5 lyricists
canto:16.- cantos
vagabond:16.- vagabonds
carcinogen:16.- carcinogens
caprice:16.- caprices
northerner:16.- northerners
shaver:16.- shavers
reincarnate:16.- reincarnated
buffoon:16.4 buffoons
guardsman:16.- guardsmen
transpose:16.- transposed transposing
toughen:16.- toughened toughening
abysmal:16.-
aorta:16.-
apostasy:16.-
artistically:16.4
boron:16.-
bronchitis:16.-
brotherly:16.-
catechism:16.-
causality:16.-
chatty:16.-
churchyard:16.-
clapper:16.-
clarion:16.-
cognac:16.-
concealment:16.-
concentric:16.-
conceptually:16.-
cursory:16.-
dearth:16.-
denominated:16.-
disservice:16.-
distaste:16.-
ejaculation:16.-
epileptic:16.-
erasure:16.-
exquisitely:16.-
facilitation:16.4
favourably:16.4
firefighting:16.-
firestorm:16.-
flawlessly:16.-
forefathers:16.-
fundamentalism:16.-
gad:16.-
girth:16.-
godmother:16.-
hellish:16.-
hemoglobin:16.-
hourglass:16.-
hygienic:16.-
idiocy:16.-
impersonal:16.4
incontinence:16.-
liquefied:16.-
malevolent:16.-
matrimony:16.-
mechanized:16.-
mercilessly:16.-
midweek:16.-
necrosis:16.-
nth:16.-
onerous:16.-
permeability:16.-
plunger:16.-
priestly:16.-
printable:16.-
prodigal:16.-
prodigious:16.-
qualms:16.-
recluse:16.5
refresher:16.-
retroactive:16.-
reverb:16.5
schoolhouse:16.-
seashore:16.-
seclusion:16.-
selenium:16.-
spangled:16.-
spiteful:16.-
sporadically:16.-
stubbornly:16.3
subtropical:16.-
summation:16.-
superimposed:16.-
tiredness:16.3
underpants:16.2
underprivileged:16.-
unimpressed:16.-
unreasonably:16.-
unrelenting:16.-
unsupervised:16.-
vegetative:16.-
weirdness:16.-
woefully:16.-
monolith:16.- monoliths
abhor:16.5 abhorred abhors
desertion:16.4 desertions
carburetor:16.- carburetors
eyeglass:16.- eyeglasses
searcher:16.- searchers
recur:16.- recurred recurs
reheat:16.- reheated reheating
faker:16.- fakers
dipper:16.- dippers
thrush:16.- thrushes
customise:16.- customised
regale:16.- regalia regaled
vesicle:16.- vesicles
defame:16.- defamed defaming
heckle:16.- heckling heckled
poi:16.- pois
savanna:16.- savannas
ransack:16.- ransacked ransacking
crewman:16.- crewmen
metabolize:16.- metabolized metabolizing
obstetrician:16.- obstetricians
trawler:16.- trawlers
desecrate:16.- desecrated desecrating
wriggle:16.- wriggling wriggled
knead:16.- kneading kneaded
washroom:16.- washrooms
sanitize:16.- sanitized sanitizing
dinghy:16.- dinghies
fiddler:16.4 fiddlers
nudist:16.- nudists
luminary:16.- luminaries
chaperone:16.- chaperones
chickpea:16.- chickpeas
centipede:16.- centipedes
granule:16.- granules
duster:16.- dusters
hatchery:16.- hatcheries
inequity:16.- inequities
minnow:16.- minnows
abut:16.- abutting abuts
commercialize:16.- commercialized commercializing
acumen:16.-
admirably:16.-
alumnus:16.-
applicability:16.-
approachable:16.-
asexual:16.-
balding:16.-
bannister:16.-
beryl:16.-
buttery:16.-
celibacy:16.-
choppy:16.-
chromatic:16.-
chronologically:16.5
columbine:16.-
countenance:16.-
cryptography:16.-
dapper:16.-
deathly:16.-
delightfully:16.-
dermatitis:16.-
devaluation:16.-
dictatorial:16.-
disinterested:16.-
dynamical:16.-
environs:16.-
errant:16.-
esophagus:16.-
flatly:16.-
fluently:16.2
handcrafted:16.-
heartily:16.-
helplessness:16.-
helpline:16.-
impartiality:16.-
incessantly:16.-
inertial:16.-
involuntarily:16.2
irreparable:16.-
lactic:16.-
larval:16.-
laterally:16.-
lawlessness:16.-
liberally:16.-
lopsided:16.-
lunacy:16.-
mantel:16.-
mayday:16.-
misinformed:16.-
nonpartisan:16.-
noxious:16.-
nucleic:16.-
octagon:16.-
opulent:16.5
outstretched:16.-
overbearing:16.-
pectoral:16.-
perplexing:16.-
preexisting:16.-
primrose:16.-
pulsating:16.-
pungent:16.-
radioactivity:16.-
recessive:16.4
relativistic:16.-
replete:16.-
repugnant:16.-
rote:16.-
rudeness:16.-
scat:16.-
scissor:16.-
skilful:16.3
snot:16.-
spineless:16.-
standardised:16.-
subtraction:16.-
tartan:16.-
taut:16.4
undying:16.-
unequivocal:16.5
uneventful:16.4
unfathomable:16.-
ungodly:16.3
unprofitable:16.-
unsung:16.-
valour:16.-
windscreen:16.2
patronize:16.5 patronized
ascetic:16.- ascetics
hatter:16.- hatters
modulator:16.- modulators
jeer:16.- jeering jeers jeered
repudiate:16.- repudiated repudiating
cadaver:16.- cadavers
lope:16.- lopes
bootie:16.- booties
hobbyist:16.- hobbyists
nematode:16.- nematodes
pollinate:16.- pollinated pollinating
ventricle:16.- ventricles
apostate:16.- apostates
gremlin:16.- gremlins
prospector:16.- prospectors
pauper:16.- paupers
conifer:16.- conifers
corrode:16.- corroded corroding
antecedent:16.- antecedents
dismount:16.- dismounted
sinkhole:16.- sinkholes
duckling:16.- ducklings
sequester:16.- sequestered
poncho:16.- ponchos
gerrymander:16.- gerrymandering gerrymandered
placeholder:16.- placeholders
predisposition:16.- predispositions
yip:16.- yips
caliper:16.- calipers
mallard:16.- mallards
weevil:16.- weevils
padlock:16.- padlocks padlocked
cotswold:16.- cotswolds
geographer:16.- geographers
whorl:16.- whorls
fallow:16.- fallows
stockbroker:16.- stockbrokers
thicket:16.5 thickets
piranha:16.- piranhas
manatee:16.- manatees
oilfield:16.- oilfields
disbursement:16.- disbursements
aggrieved:16.-
albatross:16.-
antivirus:16.3
assemblyman:16.-
autocratic:16.-
bereaved:16.-
boldness:16.-
breakage:16.-
capitulation:16.-
carelessly:16.2
carotid:16.-
coed:16.-
coexistence:16.-
cursive:16.-
deafness:16.-
disoriented:16.-
drywall:16.-
eagerness:16.2
elliptic:16.-
epicenter:16.-
erstwhile:16.-
ferocity:16.5
flagstaff:16.-
fluidity:16.-
gaunt:16.-
groundhog:16.-
hairless:16.-
homely:16.4
inbred:16.-
incase:16.-
indescribable:16.3
indoctrination:16.-
inductive:16.-
inevitability:16.-
infatuated:16.-
infatuation:16.-
infighting:16.-
inkling:16.-
innuendo:16.5
instantaneously:16.5
interchangeably:16.-
interfaith:16.-
introspective:16.-
landlady:16.3
larceny:16.-
leanings:16.-
luminosity:16.-
matrimonial:16.-
menstruation:16.-
minimalism:16.-
misgivings:16.-
nether:16.-
perpetuity:16.-
pliers:16.-
pluralism:16.-
portability:16.-
psychopathic:16.-
randomness:16.-
rectal:16.-
recursive:16.-
riddance:16.-
ruthlessly:16.-
saucy:16.-
sculptural:16.-
servo:16.-
shyness:16.-
spandex:16.-
sportswear:16.-
steakhouse:16.-
stratosphere:16.5
stucco:16.-
suave:16.-
succinct:16.-
superficially:16.4
taxonomic:16.-
telltale:16.4
thoughtless:16.3
tibia:16.-
titular:16.-
torrential:16.5
valence:16.-
virtuoso:16.5
xenon:16.-
diehard:16.- diehards
excommunicate:16.- excommunicated
gigabyte:16.- gigabytes
tiptoe:16.3 tiptoeing tiptoes
slither:16.5 slithering slithered
halogen:16.- halogens
flavoring:16.- flavorings
decibel:16.- decibels
epitaph:16.- epitaphs
snowmobile:16.- snowmobiles
antagonize:16.- antagonizing antagonized
ream:16.- reams reamed
depreciate:16.- depreciated depreciating
photojournalist:16.- photojournalists
ligature:16.- ligatures
bate:16.- bated
suckle:16.- suckling
elope:16.- eloped eloping
plagiarize:16.- plagiarized plagiarizing
misstep:16.- missteps
adjudicate:16.- adjudicated adjudicating
beaker:16.- beakers
teamster:16.- teamsters
attenuate:16.- attenuated
silencer:16.- silencers
malignancy:16.- malignancies
objector:16.- objectors
spud:16.- spuds
rind:16.- rinds
reverberate:16.5 reverberating reverberated reverberates
guarantor:16.- guarantors
trudge:16.- trudged trudging
testis:16.- testes
figurehead:16.- figureheads
girdle:16.- girdles
kinsman:16.- kinsmen
homemaker:16.- homemakers
collectable:16.- collectables
sleuth:16.- sleuthing sleuths
ganglion:16.- ganglia
sunbathe:16.2 sunbathing
bough:16.- boughs
loiter:16.5 loitering
molester:16.- molesters
acme:16.-
addendum:16.-
afoot:16.-
amenable:16.-
amity:16.-
antibacterial:16.3
argumentative:16.-
baccalaureate:16.-
bearable:16.-
biosphere:16.-
calmness:16.2
canny:16.-
chairwoman:16.-
characterisation:16.4
cilantro:16.-
circumcised:16.-
civics:16.-
clipboard:16.-
compensatory:16.-
contemplative:16.-
convocation:16.-
culpable:16.-
diocesan:16.-
divination:16.5
drunkenness:16.-
epistemology:16.-
fabled:16.5
fatherhood:16.-
femoral:16.-
fraudulently:16.-
gander:16.-
gauze:16.-
geometrical:16.-
immaterial:16.-
inflationary:16.-
inflexible:16.-
intercom:16.-
inwards:16.-
knighthood:16.-
lifesaving:16.-
machinations:16.-
marmalade:16.-
naturalization:16.-
numbness:16.-
occidental:16.-
princely:16.-
psoriasis:16.-
putty:16.-
radicalism:16.-
radon:16.-
retardation:16.-
revitalization:16.-
rudely:16.2
shrinkage:16.-
sleeveless:16.-
southerly:16.-
strapping:16.4
superstructure:16.-
telephony:16.-
transcendence:16.-
triage:16.-
ulterior:16.-
unambiguous:16.-
undetermined:16.-
undulating:16.-
unfettered:16.-
venison:16.-
rubric:16.- rubrics
waft:16.- wafting wafted wafts
comforter:16.- comforters
locksmith:16.- locksmiths
midge:16.- midges
sate:16.- sated sates
bagpipe:16.- bagpipes
crimp:16.- crimped crimping
bide:16.- biding
haystack:16.- haystacks
perishable:16.- perishables
tricycle:16.- tricycles
monstrosity:16.- monstrosities
raindrop:16.- raindrops
ravish:16.5 ravishing ravished
estimator:16.- estimators
irritant:16.- irritants
registrant:16.- registrants
proofread:16.- proofreading
crag:16.- crags
litigate:16.- litigated litigating
policyholder:16.- policyholders
perturbation:16.- perturbations
charlatan:16.- charlatans
chomp:16.- chomping
subplot:16.3 subplots
preposition:16.2 prepositions
rebut:16.- rebutted rebutting
sloop:16.- sloops
slob:16.4 slobs
quibble:16.- quibbling quibbles
restaurateur:16.- restaurateurs
disavow:16.- disavowed
grownup:16.- grownups
lemur:16.- lemurs
afterthought:16.-
archetypal:16.5
artful:16.-
ascendancy:16.-
asynchronous:16.-
attuned:16.5
banal:16.-
befitting:16.-
bluish:16.-
bombardier:16.-
bookkeeper:16.-
bountiful:16.-
calico:16.-
categorical:16.-
cirrhosis:16.-
clingy:16.-
codeine:16.-
colitis:16.-
combative:16.-
conceited:16.-
consecration:16.-
conspicuously:16.-
curie:16.-
cuteness:16.-
dilation:16.-
directorial:16.-
disparaging:16.5
dodo:16.-
draconian:16.-
eerily:16.-
emotive:16.-
empirically:16.-
epsilon:16.-
expeditionary:16.-
firstborn:16.-
flowery:16.-
handsomely:16.-
hapless:16.5
humanistic:16.-
impervious:16.4
implausible:16.-
indeterminate:16.-
innocently:16.3
inroads:16.-
intractable:16.-
litany:16.-
localised:16.-
locomotion:16.5
mailman:16.-
opinionated:16.-
outfitters:16.-
paradoxical:16.5
parched:16.-
pate:16.-
patently:16.-
primacy:16.-
refractory:16.-
regrettably:16.3
reorganisation:16.-
resupply:16.-
retraction:16.-
shakespearean:16.3
shortness:16.3
shrill:16.-
soulless:16.-
stagecoach:16.-
tactically:16.5
telepathy:16.-
thesaurus:16.-
thorax:16.-
unattainable:16.-
unexplored:16.-
unsold:16.-
unsubstantiated:16.-
uptight:16.-
virulent:16.-
waterfowl:16.-
womanhood:16.-
worrisome:16.-
tablecloth:16.3 tablecloths
repackage:16.- repackaged repackaging
legalise:16.- legalised legalising
flyover:16.- flyovers
humpback:16.- humpbacks
pail:16.- pails
polyp:16.- polyps
engraver:16.- engravers
serf:16.- serfs
gargoyle:16.- gargoyles
apostrophe:16.3 apostrophes
shanty:16.- shanties
inaugurate:16.- inaugurating inaugurates
predominate:16.- predominates predominated
hairpin:16.- hairpins
wisp:16.- wisps
unseat:16.- unseated unseating
seabird:16.- seabirds
peacemaker:16.- peacemakers
adverb:16.2 adverbs
anion:16.- anions
blurb:16.5 blurbs
distiller:16.- distillers
humanize:16.3 humanized humanizing
bantam:16.- bantams
rearrangement:16.- rearrangements
upturn:16.- upturned
marigold:16.- marigolds
songbird:16.- songbirds
jiggle:16.- jiggling
mimosa:16.- mimosas
teardrop:16.- teardrops
sarcophagus:16.- sarcophagi
blimp:16.- blimps
misjudge:16.- misjudged
lioness:16.- lionesses
shrew:16.- shrews
pygmy:16.- pygmies
tarantula:16.- tarantulas
barnacle:16.- barnacles
passerby:16.- passersby
alkaloid:16.- alkaloids
hydrant:16.- hydrants
exhort:16.- exhorted exhorting exhorts
fizzle:16.- fizzled fizzles
alluvial:16.-
ascendant:16.-
brahma:16.-
brisket:16.-
circulatory:16.-
climactic:16.4
cowl:16.-
decently:16.-
decentralization:16.-
decorum:16.-
deft:16.-
distinguishable:16.-
earnestly:16.-
emblematic:16.-
enslavement:16.-
enviable:16.4
firehouse:16.-
flaky:16.-
foolproof:16.-
forgetful:16.-
forgettable:16.-
gallantry:16.-
gamut:16.-
heartburn:16.-
heroics:16.-
homeopathy:16.-
impersonation:16.4
intensively:16.-
kamikaze:16.-
kelp:16.-
lute:16.-
meaningfully:16.-
merino:16.-
nautilus:16.-
oceanography:16.-
papaya:16.3
partisanship:16.-
pearly:16.-
periscope:16.-
pernicious:16.-
physiotherapy:16.-
pigmentation:16.-
posthumously:16.-
preamble:16.-
prim:16.-
racketeering:16.-
regatta:16.-
savagery:16.-
sequentially:16.-
stubble:16.-
supple:16.4
tipsy:16.-
topaz:16.-
turmeric:16.-
unchallenged:16.-
uninteresting:16.2
veneration:16.4
vigour:16.3
vitriol:16.-
yaw:16.-
scythe:16.3 scythes
incinerator:16.- incinerators
nodule:16.- nodules
searchlight:16.- searchlights
cistern:16.- cisterns
dietitian:16.- dietitians
meringue:16.- meringues
minibus:16.- minibuses
standardize:16.- standardizing
depositor:16.- depositors
multiplex:16.- multiplexes
krone:16.- kroner
paralegal:16.- paralegals
twit:16.- twits
ellipse:16.- ellipses
beekeeper:16.- beekeepers
armband:16.- armbands
chronicler:16.- chroniclers
slouch:16.- slouching
herbivore:16.- herbivores
prankster:16.- pranksters
prelate:16.- prelates
midshipman:16.- midshipmen
sulk:16.- sulking
submersible:16.- submersibles
sundae:16.- sundaes
extol:16.- extolling extolled
recollect:16.3 recollected recollects
hoarder:16.- hoarders
obelisk:16.- obelisks
awning:16.- awnings
bungle:16.- bungled bungling
doorman:16.- doormen
savour:16.- savouring
ashtray:16.- ashtrays
iniquity:16.- iniquities
categorise:16.2 categorised
modulus:16.- moduli
overcoat:16.3 overcoats
germinate:16.- germinated germinating
bushing:16.- bushings
iterate:16.- iterated iterating
plantain:16.- plantains
bemoan:16.- bemoaning bemoaned bemoans
joiner:16.- joiners
pontoon:16.- pontoons
privatise:16.- privatised privatising
scald:16.- scalding scalded
adaptability:16.-
aggressiveness:16.-
allegorical:16.5
argon:16.-
astonishingly:16.-
astonishment:16.3
backhand:16.-
beryllium:16.-
betrothed:16.-
bloodthirsty:16.-
boisterous:16.-
briar:16.-
cacao:16.-
capacitance:16.-
carriageway:16.-
chagrin:16.-
combustible:16.-
decadence:16.-
deconstruction:16.-
defamatory:16.-
depravity:16.5
disheartening:16.-
equaliser:16.-
glassware:16.-
gooey:16.-
habitually:16.-
headgear:16.-
hemlock:16.-
hydraulics:16.-
hydrolysis:16.-
hyperactivity:16.-
illiteracy:16.-
incitement:16.-
inconsequential:16.-
indignant:16.5
infamy:16.-
infertile:16.-
insolvent:16.-
intergalactic:16.-
irregularly:16.-
iterative:16.-
lighthearted:16.-
lookup:16.-
lupin:16.-
meagre:16.5
meditative:16.-
mildew:16.-
mindedness:16.-
mufti:16.-
multivariate:16.-
nadir:16.-
notepad:16.-
numerically:16.-
nutcracker:16.-
paltry:16.-
pinkie:16.-
placer:16.-
precocious:16.5
preconceived:16.-
presumptuous:16.-
probabilistic:16.-
pronto:16.-
purview:16.-
quicksilver:16.-
quince:16.-
ravioli:16.-
spatula:16.-
tetanus:16.-
thrifty:16.-
thrombosis:16.-
townspeople:16.-
undersea:16.3
unopposed:16.-
wanton:16.-
wedlock:16.-
welterweight:16.-
wry:16.4
yon:16.-
impropriety:16.- improprieties
stammer:16.3 stammering stammered
indent:16.3 indented
redecorate:16.- redecorating redecorated
equalise:16.- equalised equalising
cobblestone:16.- cobblestones
hitchhike:16.- hitchhiking hitchhiked
analgesic:16.- analgesics
publicise:16.3 publicised
radiologist:16.- radiologists
vole:16.- voles
seamstress:16.- seamstresses
levitate:16.- levitating levitated
buzzword:16.- buzzwords
geneticist:16.- geneticists
indiscretion:16.5 indiscretions
monger:16.- mongers
outbuilding:16.- outbuildings
dumbbell:16.- dumbbells
plotter:16.- plotters
normalise:16.- normalised normalising
droop:16.3 drooping
deadbeat:16.- deadbeats
pram:16.- prams
viaduct:16.- viaducts
broach:16.- broached
psychotherapist:16.- psychotherapists
gob:16.- gobs
dingo:16.- dingoes
honeybee:16.- honeybees
strum:16.- strumming
abominable:16.-
absolution:16.-
adequacy:16.-
amalgam:16.-
ambulatory:16.-
annulment:16.-
benzene:16.-
blackish:16.-
brevity:16.5
burdensome:16.3
cadmium:16.-
carnivorous:16.-
characteristically:16.-
claustrophobic:16.4
crayfish:16.-
cuckold:16.-
deftly:16.-
dispensation:16.-
eaves:16.-
euphoric:16.5
evangelism:16.-
exploitative:16.-
frostbite:16.-
handyman:16.-
heretical:16.-
immeasurable:17.-
immorality:17.-
immutable:17.-
impressionable:17.-
impressionist:17.3
indisputable:17.-
inset:17.-
interpolation:17.-
licorice:17.-
linearly:17.4
maliciously:17.5
menagerie:17.-
metallurgical:17.-
midpoint:17.-
nosy:17.-
oligarchy:17.-
omnipotent:17.-
parallax:17.-
penniless:17.2
photogenic:17.-
polymerization:17.-
predictability:17.-
quaternary:17.-
quintet:17.-
retaliatory:17.-
rhinoceros:17.3
sawdust:17.-
scrotum:17.-
scruffy:17.-
sewerage:17.-
shoo:17.-
smoothness:17.-
spontaneity:17.5
stateless:17.-
stepson:17.-
stunningly:17.-
surly:17.-
thyself:17.-
torsion:17.-
touchstone:17.-
treatable:17.-
trouser:17.-
unbound:17.-
uncalled:17.-
undemocratic:17.-
underpaid:17.-
uninvited:17.-
unnerving:17.5
unpunished:17.-
unrecognized:17.-
untested:17.-
urethra:17.-
verve:17.4
weighty:17.-
zephyr:17.-
cobweb:17.- cobwebs
shallot:17.- shallots
segregate:17.- segregating
appellation:17.- appellations
pariah:17.- pariahs
incompatibility:17.- incompatibilities
surrealist:17.5 surrealists
dockyard:17.- dockyards
feller:17.- fellers
impersonator:17.4 impersonators
lumberjack:17.- lumberjacks
bludgeon:17.- bludgeoned bludgeoning
deplore:17.- deplored deplores
coauthor:17.- coauthors coauthored
swathe:17.- swathes swathed
pedicure:17.4 pedicures
venerate:17.4 venerated
leprechaun:17.- leprechauns
newsstand:17.- newsstands
cantilever:17.- cantilevered
slat:17.- slats
overshoot:17.- overshot overshooting
rambler:17.- ramblers
afflict:17.- afflicting afflicts
commandeer:17.- commandeered commandeering
oddball:17.- oddballs
entomologist:17.- entomologists
contravene:17.- contravened contravenes contravening
flirtation:17.- flirtations
suspender:17.- suspenders
triglyceride:17.- triglycerides
hotshot:17.- hotshots
outsmart:17.- outsmarted
foursome:17.- foursomes
bloomer:17.- bloomers
pulsar:17.- pulsars
forecaster:17.- forecasters
accede:17.- acceded
misspell:17.- misspelling misspellings
purveyor:17.- purveyors
baptize:17.- baptizing
exemplar:17.- exemplars
rhinestone:17.- rhinestones
ophthalmologist:17.- ophthalmologists
adversarial:17.-
amiable:17.-
amphitheatre:17.-
antagonism:17.-
antebellum:17.-
apathetic:17.-
ballistics:17.-
bewildering:17.-
billiards:17.4
biodegradable:17.-
blasphemous:17.-
chipper:17.-
clunky:17.-
collider:17.5
contemporaneous:17.-
cutthroat:17.-
deceptively:17.-
demography:17.4
devilish:17.-
disloyal:17.-
dissociation:17.-
earthen:17.-
entrapment:17.-
erectile:17.-
gaol:17.2
grainy:17.-
greenery:17.-
gynecology:17.-
handily:17.-
henna:17.-
hussey:17.-
indigestion:17.-
infarction:17.-
intonation:17.-
inversely:17.-
justly:17.4
kaleidoscope:17.-
lactation:17.-
liberalization:17.-
lumpy:17.-
malaise:17.-
meatloaf:17.-
menial:17.5
merrily:17.-
monogamous:17.-
mountaineering:17.-
napalm:17.-
negation:17.-
neurosurgery:17.-
olden:17.-
oneness:17.-
opacity:17.5
paediatric:17.-
painstakingly:17.5
parentage:17.-
practicable:17.-
qua:17.-
reflexive:17.-
shad:17.-
skillfully:17.3
sombre:17.4
stoker:17.-
subjectivity:17.-
subliminal:17.-
symphonic:17.-
teak:17.-
teary:17.-
teething:17.-
tuba:17.-
twofold:17.-
uncontested:17.-
urea:17.-
villainous:17.-
voluminous:17.-
immobilize:17.- immobilized
signpost:17.2 signposts signposted
reptilian:17.5 reptilians
camcorder:17.- camcorders
counterbalance:17.- counterbalanced
frailty:17.- frailties
yeoman:17.- yeomen
walkout:17.- walkouts
ogle:17.- ogling
overeat:17.- overeating
sidestep:17.- sidestepped sidestepping
worshiper:17.- worshipers
adjuster:17.- adjusters
overreach:17.- overreaching
unbeliever:17.- unbelievers
dalmatian:17.- dalmatians
malady:17.3 maladies
lookalike:17.- lookalikes
platitude:17.- platitudes
fidget:17.- fidgeting
pollster:17.- pollsters
truckload:17.- truckloads
apothecary:17.- apothecaries
respirator:17.- respirators
polemic:17.- polemics
diuretic:17.- diuretics
peddler:17.- peddlers
shuck:17.- shucks
resuscitate:17.5 resuscitated
tannin:17.- tannins
extractor:17.- extractors
manhole:17.- manholes
taster:17.- tasters
teacup:17.- teacups
raincoat:17.1 raincoats
pretence:17.- pretences
abed:17.-
adieu:17.-
aground:17.-
antiviral:17.-
baronet:17.-
bearish:17.-
bitumen:17.-
bygone:17.-
carelessness:17.2
commensurate:17.5
crescendo:17.-
dauphin:17.-
doughty:17.-
dusky:17.-
eloquence:17.3
excrement:17.-
expedient:17.-
forlorn:17.5
fragmentary:17.-
gab:17.-
gaudy:17.3
grout:17.-
haddock:17.-
homeopathic:17.-
hydrology:17.-
ibis:17.-
indecisive:17.-
indefensible:17.-
indivisible:17.-
ineffectual:17.-
inextricably:17.-
innermost:17.2
insoluble:17.-
keyhole:17.-
mayflower:17.-
melanin:17.-
musty:17.-
normalcy:17.-
oceanographic:17.-
overblown:17.-
pathos:17.4
peninsular:17.-
physicality:17.4
portraiture:17.5
potable:17.-
punctual:17.3
quadrangle:17.-
quickness:17.-
reentry:17.-
rephrase:17.-
robustness:17.-
satisfactorily:17.-
scriptural:17.-
seedy:17.5
sleet:17.-
slugger:17.-
sorghum:17.-
stubbornness:17.-
subcutaneous:17.-
subservient:17.-
succinctly:17.-
summarily:17.5
tattered:17.-
tinge:17.-
tribesmen:17.-
tux:17.-
uncomplicated:17.-
unconnected:17.-
underweight:17.-
undetectable:17.-
unprovoked:17.-
unremarkable:17.-
untrustworthy:17.-
volition:17.-
gaffe:17.- gaffes
puffin:17.- puffins
spurn:17.- spurned
interrogator:17.- interrogators
monopolize:17.- monopolized monopolizing
bodega:17.- bodegas
steeple:17.- steeples
professorship:17.- professorships
waddle:17.- waddling waddled
assembler:17.- assemblers
aphid:17.- aphids
sharpshooter:17.- sharpshooters
discoverer:17.- discoverers
racquet:17.- racquets
instigator:17.- instigators
detonator:17.- detonators
curler:17.- curlers
tadpole:17.- tadpoles
billow:17.- billowing billows
conjugation:17.- conjugations
shim:17.- shims
poser:17.- posers
initialize:17.- initialized initializing
rube:17.- rubes
shrivel:17.- shriveled shrivelled
clamour:17.- clamouring
sheaf:17.5 sheaves
courtesan:17.- courtesans
dissociate:17.- dissociated dissociating
chide:17.- chided chiding chides
tamale:17.- tamales
misfire:17.- misfired misfires misfiring
rationalization:17.- rationalizations
bevel:17.- beveled
sunspot:17.- sunspots
geld:17.- gelding
capitulate:17.- capitulated
convulsion:17.- convulsions
piggyback:17.- piggybacking
aimlessly:17.4
alfalfa:17.-
brimstone:17.5
bunt:17.-
burly:17.-
categorization:17.3
cognizant:17.-
conceit:17.3
conservatively:17.-
coolness:17.-
covertly:17.-
defenceless:17.-
dingy:17.-
disillusionment:17.4
droppings:17.-
drowsy:17.-
elaboration:17.4
eminently:17.-
feverish:17.-
fizzy:17.-
forcible:17.-
frenzied:17.-
frightful:17.-
geopolitics:17.-
halter:17.-
idolatry:17.-
indelible:17.-
infantile:17.-
interplanetary:17.-
irreverent:17.-
isthmus:17.-
itinerant:17.-
leniency:17.-
lymphatic:17.-
malleable:17.5
mercurial:17.-
mores:17.-
outpouring:17.-
parson:17.-
personification:17.3
piecemeal:17.-
presumptive:17.-
racy:17.-
raucous:17.-
resolutely:17.-
respectability:17.-
retrospectively:17.-
sanctum:17.-
sensuality:17.-
sequoia:17.-
serrated:17.-
steely:17.3
surety:17.-
sweatpants:17.-
syntactic:17.-
totalitarianism:17.-
unassuming:17.-
undersecretary:17.-
unintelligible:17.-
unorganized:17.-
verity:17.-
victimization:17.-
incinerate:17.- incinerated
tine:17.- tines
indentation:17.- indentations
clang:17.- clanging
rewire:17.- rewiring rewired
emancipate:17.- emancipated
readjust:17.- readjusting readjusted
conservator:17.- conservators
sandbag:17.- sandbags
toiletry:17.- toiletries
yearling:17.- yearlings
excrete:17.- excreted
romanticize:17.- romanticized romanticizing
unfurl:17.- unfurled unfurling
lop:17.- lopped
homily:17.- homilies
whaler:17.- whalers
jettison:17.- jettisoned
elegy:17.- elegies
expunge:17.- expunged
undercurrent:17.- undercurrents
muff:17.- muffs
allay:17.- allayed
reapply:17.- reapplied
shirk:17.- shirking
prance:17.3 prancing
dishonour:17.- dishonoured
gratuity:17.- gratuities
lithograph:17.- lithographs
slurp:17.- slurping
physiotherapist:17.- physiotherapists
spammer:17.- spammers
tincture:17.- tinctures
muffler:17.- mufflers
gild:17.- gilding
singe:17.5 singed
privateer:17.- privateers
sapling:17.- saplings
dote:17.- doting doted
rehash:17.- rehashed rehashing
jostle:17.- jostling jostled
minuteman:17.- minutemen
latrine:17.- latrines
neocon:17.- neocons
actuary:17.- actuaries
pummel:17.- pummeled pummeling
wrecker:17.- wreckers
absorbent:17.-
acrobatic:17.5
acuity:17.-
agate:17.-
airstrip:17.-
antiquarian:17.-
antiseptic:17.-
archduke:17.-
aster:17.-
attenuation:17.-
avionics:17.-
beholder:17.-
brahman:17.-
burg:17.-
cathartic:17.-
citywide:17.3
comatose:17.-
commissary:17.-
consternation:17.5
corneal:17.-
cornet:17.3
defensible:17.-
dipole:17.-
discoloration:17.-
dissipation:17.-
dynamism:17.-
encyclopaedia:17.2
entomology:17.-
extravagance:17.4
factually:17.-
falconer:17.-
fiscally:17.-
flume:17.-
gallbladder:17.-
gigabit:17.-
glut:17.-
godless:17.-
gruff:17.-
helical:17.-
hookah:17.-
igneous:17.-
implosion:17.-
incredulous:17.-
intensification:17.-
interwoven:17.-
lyrically:17.5
mezzanine:17.-
mistletoe:17.-
mumps:17.-
potash:17.-
presentable:17.-
raunchy:17.4
rho:17.-
roughness:17.-
salve:17.4
sanatorium:17.-
savoury:17.-
scaly:17.-
sentimentality:17.-
switchboard:17.-
unfairness:17.-
unwieldy:17.-
urology:17.-
vertebral:17.-
wingspan:17.-
pessimist:17.3 pessimists
pretension:17.- pretensions
floorboard:17.- floorboards
cuticle:17.- cuticles
moraine:17.- moraines
anemone:17.- anemones
debrief:17.- debriefing
broil:17.- broiled broiling
overwrite:17.- overwritten overwriting
denizen:17.- denizens
trumpeter:17.- trumpeters
preconception:17.5 preconceptions
savant:17.- savants
denunciation:17.5 denunciations
plop:17.- plopped
accumulator:17.- accumulators
armadillo:17.- armadillos
wristwatch:17.2 wristwatches
pucker:17.- puckered puckering
disparage:17.5 disparaged
colonise:17.- colonised colonising
sympathise:17.3 sympathised
ladybug:17.- ladybugs
bloodhound:17.- bloodhounds
cabana:17.- cabanas
disbelieve:17.- disbelieving disbelieved
paleontologist:17.- paleontologists
roaster:17.- roasters
perforation:17.- perforations
teeter:17.- teetering
abdication:17.-
admittance:17.-
ambivalence:17.-
amphitheater:17.-
arboretum:17.-
arraignment:17.-
bereft:17.5
bicentennial:17.-
blameless:17.-
bravado:17.-
candor:17.-
cassava:17.-
cellulite:17.-
chaste:17.-
communicable:17.-
convergent:17.-
cosmological:17.-
craps:17.-
crick:17.-
cypher:17.-
derision:17.5
dollhouse:17.-
dressage:17.-
dysentery:17.-
ecologically:17.3
executable:17.-
filet:17.-
firmness:17.3
germination:17.-
goodie:17.-
hardback:17.-
healthful:17.-
hearse:17.-
helplessly:17.-
immaturity:17.-
inclement:17.-
iridescent:17.-
justifiably:17.-
laborious:17.-
lavishly:17.-
legible:17.-
lingual:17.-
livable:17.-
lowercase:17.-
malnourished:17.-
manna:17.-
microcosm:17.-
misdeeds:17.-
multifaceted:17.-
multiplicity:17.-
obsessively:17.-
oregano:17.-
outplayed:17.-
outrageously:17.-
passable:17.-
polystyrene:17.-
pontiff:17.-
preemptive:17.-
proletarian:17.-
radium:17.3
rancid:17.-
recoverable:17.-
redistricting:17.-
restlessness:17.-
selectivity:17.5
suffocation:17.-
syndication:17.-
tenfold:17.-
thrall:17.-
togetherness:17.-
topographical:17.5
trite:17.-
undamaged:17.-
unrivalled:17.-
verily:17.5
vocally:17.-
wily:17.-
workhouse:17.-
weeknight:17.- weeknights
commissar:17.- commissars
storehouse:17.- storehouses
anagram:17.- anagrams
exhume:17.- exhumed
dehumanize:17.3 dehumanizing dehumanized
realign:17.- realigned realigning
immortalize:17.4 immortalized
supercharger:17.- superchargers
petticoat:17.- petticoats
heifer:17.4 heifers
drapery:17.3 draperies
joust:17.- jousting
eventuality:17.- eventualities
clank:17.- clanking
arsonist:17.- arsonists
morsel:17.- morsels
readout:17.- readouts
derailment:17.- derailments
zirconium:17.- zirconia
itemize:17.- itemized
encoder:17.- encoders
mete:17.- meted
overcook:17.- overcooked
rigour:17.- rigours
silicate:17.- silicates
squall:17.- squalls
hemorrhoid:17.- hemorrhoids
workaholic:17.3 workaholics
headdress:17.- headdresses
gunboat:17.- gunboats
liquidator:17.- liquidators
blinker:17.- blinkers blinkered
doubter:17.- doubters
outtake:17.- outtakes
leer:17.- leering
earthworm:17.- earthworms
acetone:17.-
actuarial:17.-
anathema:17.-
appeasement:17.-
barrack:17.-
batty:17.-
boyish:17.-
buckwheat:17.-
buttercup:17.-
capricious:17.-
carcinogenic:17.-
chiffon:17.-
chloroform:17.-
conch:17.-
conveyance:17.-
cottonwood:17.-
crankshaft:17.-
crossbar:17.-
demarcation:17.-
desalination:17.-
dimly:17.-
discernment:17.-
disrepair:17.-
engrossed:17.-
entwined:17.-
euclidean:17.-
extraneous:17.-
exuberance:17.4
ferrous:17.-
feta:17.-
foreboding:17.-
gridlock:17.-
herbaceous:17.-
hither:17.-
honorably:17.-
hurriedly:17.2
illusory:17.-
inadvertent:17.-
inaudible:17.-
incapacity:17.-
industrious:17.-
ingress:17.-
insufferable:17.-
isometric:17.-
jib:17.-
jute:17.-
magnificence:17.-
matchmaker:17.-
measly:17.-
moronic:17.-
multidimensional:17.-
naturalism:17.-
neoclassical:17.-
newsworthy:17.3
omnipresent:17.-
osmosis:17.-
paganism:17.-
paleontology:17.-
parabolic:17.-
parlance:17.-
permafrost:17.-
plexus:17.-
politic:17.-
preeminent:17.5
prefabricated:17.-
propriety:17.-
provisionally:17.-
rejuvenation:17.-
scratchy:17.-
sensuous:17.-
showy:17.4
silliness:17.-
spate:17.-
stealthy:17.-
storybook:17.-
strobe:17.-
suburbia:17.4
sylvan:17.-
tabby:17.-
thorium:17.-
throes:17.-
tomboy:17.-
unaltered:17.-
unclassified:17.-
unfavourable:17.-
unloved:17.-
unsightly:17.-
vise:17.-
watertight:17.-
wherefore:17.-
windward:17.-
wok:17.-
woodcock:17.-
interlock:17.- interlocked
peony:17.- peonies
coddle:17.- coddled coddling
recyclable:17.- recyclables
crosswalk:17.- crosswalks
scuff:17.- scuffed
bulldoze:17.- bulldozed bulldozing
ingot:17.- ingots
abstention:17.- abstentions
aeon:17.- aeons
patrician:17.- patricians
spreader:17.- spreaders
draftsman:17.- draughtsman
adder:17.- adders
copier:17.- copiers
reenactment:17.- reenactments
doorknob:17.- doorknobs
pager:17.- pagers
unlearn:17.- unlearned unlearning
floater:17.- floaters
incantation:17.- incantations
generalise:17.3 generalised
indignity:17.3 indignities
beautify:17.3 beautifying beautified
phoneme:17.- phonemes
rifleman:17.- riflemen
woodcut:17.- woodcuts
cornice:17.- cornices
foment:17.- fomenting fomented
cicada:17.- cicadas
accretion:17.-
afresh:17.-
annular:17.-
appreciable:17.-
associative:17.-
assuredly:17.-
atherosclerosis:17.-
aural:17.-
barracuda:17.-
benevolence:17.3
bewitched:17.-
bodywork:17.-
bookcase:17.1
bracken:17.-
bridle:17.-
castration:17.-
caudal:17.-
chowder:17.-
collarbone:17.-
condolence:17.-
constructively:17.-
crematorium:17.-
dally:17.-
decontamination:17.-
demonstrably:17.-
embattled:17.-
enamored:17.-
encephalitis:17.-
enthralled:17.-
esplanade:17.-
favoritism:17.-
fervently:17.-
feudalism:17.-
fireproof:17.-
foetus:17.-
forthright:17.-
geisha:17.-
glassy:17.-
gleefully:17.-
glycogen:17.-
grubby:17.-
hacienda:17.-
iffy:17.-
immovable:17.-
irate:17.4
jugular:17.-
lethargic:17.4
mediaeval:17.3
megaphone:17.-
militarism:17.-
optionally:17.-
panacea:17.-
patronizing:17.5
pestilence:17.-
pewter:17.-
philosophically:17.-
pippin:17.-
polygraph:17.-
recklessness:17.-
rotunda:17.-
scarab:17.-
sepia:17.-
sketchbook:17.4
slapstick:17.-
sourdough:17.-
stepdaughter:17.-
stoney:17.-
stupendous:17.-
surrealism:17.5
telepathic:17.-
telescopic:17.5
tenderly:17.3
unease:17.3
unrequited:17.-
visage:17.-
zing:17.-
preschooler:17.- preschoolers
clink:17.- clinking
bicyclist:17.- bicyclists
descendent:17.- descendents
porpoise:17.- porpoises
sealant:17.- sealants
spinster:17.- spinsters
spay:17.- spayed
purifier:17.- purifiers
cosmonaut:17.- cosmonauts
defrost:17.- defrosting defrosted
sniffle:17.- sniffles sniffling
breadwinner:17.5 breadwinners
refrigerant:17.- refrigerants
mongrel:17.- mongrels
chink:17.- chinks
submerge:17.- submerging
printout:17.- printouts
ringleader:17.- ringleaders
sceptic:17.- sceptics
keepsake:17.- keepsakes
omelet:17.1 omelets
quitter:17.- quitters
alumna:17.- alumnae
misinterpretation:17.- misinterpretations
acolyte:17.- acolytes
trespasser:17.- trespassers
wheelbarrow:17.- wheelbarrows
glint:17.2 glinting
sadist:17.- sadists
nostrum:17.- nostra
dethrone:17.- dethroned
misadventure:17.- misadventures
seashell:17.- seashells
hammerhead:17.- hammerheads
neurosis:17.3 neuroses
sealer:17.- sealers
materialise:17.5 materialised
inducement:17.5 inducements
agribusiness:17.-
algorithmic:17.-
amok:17.-
angina:17.-
apolitical:17.-
archeology:17.-
astrological:17.-
auger:17.-
barman:17.2
chalkboard:17.-
conjoined:17.-
controversially:17.-
credo:17.-
cytoplasm:17.-
debauchery:17.-
decrepit:17.-
dejected:17.-
democratization:17.-
deprecating:17.-
dynastic:17.-
embarrassingly:17.-
embolism:17.-
flirtatious:17.-
flue:17.-
generative:17.-
gentleness:17.-
gnarly:17.-
haphazard:17.5
hypersensitivity:17.-
indecision:17.-
indomitable:17.-
intelligible:17.-
ionizing:17.-
irrevocably:17.5
judgemental:17.-
jurisdictional:17.-
krypton:17.-
litmus:17.-
magnificently:17.-
matador:17.-
menthol:17.-
methodically:17.-
monotone:17.-
odious:17.-
offbeat:17.-
ornamentation:17.-
overreaction:17.-
patter:17.-
peerage:17.-
permissive:17.-
powdery:17.-
prescriptive:17.5
redeemable:17.-
refraction:17.-
ringside:17.-
shifty:17.-
showman:17.-
sojourn:17.-
southernmost:17.-
sputnik:17.-
tawny:17.-
thereon:17.-
throwaway:17.-
thunderous:17.2
transcontinental:17.-
tweezers:17.-
typographical:17.-
unbeknownst:17.-
unedited:17.-
upstanding:17.-
voracious:17.4
waterworks:17.-
wilful:17.-
inoculation:17.- inoculations
transvestite:17.- transvestites
refiner:17.- refiners
juggler:17.- jugglers
retouch:17.- retouching retouched
premonition:17.- premonitions
adaptor:17.- adaptors
shoelace:17.- shoelaces
eigenvalue:17.- eigenvalues
essayist:17.3 essayists
participle:17.2 participles
chrysanthemum:17.- chrysanthemums
wench:17.- wenches
lanyard:17.- lanyards
bedbug:17.- bedbugs
hyphen:17.3 hyphens
retardant:17.- retardants
saree:17.- sarees
joist:17.- joists
outshine:17.3 outshines outshone
exhortation:17.- exhortations
salutation:17.- salutations
effluent:17.- effluents
pocketbook:17.- pocketbooks
lifer:17.- lifers
sunbeam:17.3 sunbeams
thrasher:17.- thrashers
outstrip:17.- outstripped outstrips
sleepwalk:17.- sleepwalking
applicator:17.- applicators
gratify:17.- gratified
moiety:17.- moieties
chive:17.- chives
endear:17.- endeared
pursuer:17.- pursuers
malformation:17.- malformations
rend:17.- rending
commentate:17.- commentating
jailer:17.- jailers
joule:17.- joules
bola:17.- bolas
grenadier:17.- grenadiers
indoctrinate:17.- indoctrinated
gnat:17.- gnats
snowshoe:17.- snowshoes snowshoeing
adipose:17.-
adjudication:17.-
aggravation:17.-
amorous:18.-
anemic:18.-
appendicitis:18.-
appropriateness:18.-
autumnal:18.-
awash:18.-
banishment:18.5
baptised:18.-
beastly:18.-
brainchild:18.-
brawn:18.-
bridegroom:18.-
candidly:18.4
conciliatory:18.5
correspondingly:18.-
culpability:18.-
desegregation:18.-
deservedly:18.-
digress:18.-
discus:18.-
distinctively:18.-
elaborately:18.-
empathize:18.-
energetically:18.-
excellently:18.-
extrusion:18.-
flywheel:18.-
fortnightly:18.-
fulcrum:18.-
ginseng:18.-
grimy:18.-
hibiscus:18.-
hyperactive:18.-
hysterectomy:18.-
identically:18.-
immediacy:18.-
inbreeding:18.-
incisive:18.-
inconspicuous:18.-
indebtedness:18.-
inhospitable:18.-
inoperable:18.-
insufficiently:18.-
intercession:18.-
interferon:18.-
irrevocable:18.5
irritability:18.-
laity:18.-
landlocked:18.-
latterly:18.-
leukaemia:18.-
mesmerized:18.-
mottled:18.5
mountainside:18.-
mucous:18.-
peerless:18.-
permanence:18.3
permeable:18.-
precipice:18.-
ravenous:18.-
reclusive:18.5
rosebud:18.-
scalpel:18.-
singularly:18.-
skimpy:18.-
sorceress:18.-
spaceflight:18.-
sphincter:18.-
stalinist:18.-
sternum:18.-
strangulation:18.-
stratification:18.-
stratified:18.-
stretchy:18.-
sucrose:18.-
sundry:18.-
swampy:18.-
tidings:18.-
toothache:18.1
tranquillity:18.-
transitive:18.3
trigonometry:18.-
tutelage:18.-
typhus:18.-
unconscionable:18.-
unflattering:18.-
unrecognizable:18.-
unscheduled:18.-
unstructured:18.-
voiceless:18.-
whosoever:18.-
woodman:18.-
tipper:18.- tippers
anesthesiologist:18.- anesthesiologists
nosebleed:18.- nosebleeds
plaything:18.- playthings
waistcoat:18.3 waistcoats
ladle:18.- ladles
alcove:18.- alcoves
mnemonic:18.- mnemonics
saturate:18.- saturating
archeologist:18.3 archeologists
recant:18.- recanted
sprocket:18.- sprockets
wombat:18.- wombats
expletive:18.- expletives
tress:18.- tresses
boll:18.- bolling
eggshell:18.- eggshells
bathhouse:18.3 bathhouses
culvert:18.- culverts
insinuation:18.- insinuations
rouble:18.- roubles
rainstorm:18.3 rainstorms
infomercial:18.- infomercials
reinterpret:18.- reinterpreted reinterpreting
renege:18.- reneged reneging
cinch:18.- cinched
coot:18.- coots
rime:18.- rimes
outhouse:18.- outhouses
flay:18.- flayed
acquiesce:18.- acquiesced
reclassify:18.- reclassified
bandy:18.- bandied
couplet:18.- couplets
acrobatics:18.5
aerobics:18.2
alertness:18.-
amenity:18.-
barbarism:18.-
bareback:18.-
blissfully:18.-
boneless:18.-
brainless:18.-
breathable:18.-
bur:18.-
carpool:18.3
cavernous:18.-
chaff:18.-
changeable:18.-
claret:18.-
concomitant:18.-
constipated:18.-
creationism:18.-
determinism:18.-
disaffected:18.-
disheartened:18.-
dispossessed:18.-
dumbfounded:18.-
egotistical:18.-
encrusted:18.-
erudite:18.-
fervour:18.-
guile:18.-
heft:18.-
hideaway:18.-
hilarity:18.-
homey:18.-
interment:18.-
junkyard:18.-
kingship:18.-
lifelike:18.-
loveable:18.-
marinade:18.-
melancholic:18.-
mineralogy:18.-
monogamy:18.-
monotony:18.4
mortally:18.-
moveable:18.-
natty:18.-
nebulous:18.-
occlusion:18.-
postmortem:18.-
postscript:18.-
prehistory:18.-
prismatic:18.-
punchy:18.-
quagmire:18.-
readability:18.-
refundable:18.-
repose:18.5
restful:18.-
savagely:18.-
schoolmaster:18.-
schoolwork:18.1
shaikh:18.-
shush:18.-
smoldering:18.-
soapy:18.-
spatially:18.5
spectroscopic:18.-
speedily:18.-
spiky:18.-
sulfuric:18.-
suspenseful:18.-
temperamental:18.4
tripartite:18.-
understudy:18.-
unguarded:18.-
unscientific:18.-
untamed:18.-
utilisation:18.5
vermilion:18.-
whoosh:18.-
hotbed:18.- hotbeds
regurgitate:18.- regurgitated regurgitating
floodlight:18.- floodlights floodlit
pacifier:18.- pacifiers
aphorism:18.- aphorisms
howitzer:18.- howitzers
mammogram:18.- mammograms
pogrom:18.- pogroms
geranium:18.- geraniums
ejaculate:18.- ejaculated
instrumentalist:18.- instrumentalists
pillowcase:18.3 pillowcases
headhunter:18.- headhunters
astrophysicist:18.- astrophysicists
cognate:18.- cognates
plod:18.- plodding
academician:18.- academicians
vesper:18.- vespers
croak:18.- croaked croaking
parasol:18.- parasols
satirist:18.- satirists
heckler:18.- hecklers
secessionist:18.- secessionists
inoculate:18.- inoculated
inflorescence:18.- inflorescences
arthropod:18.- arthropods
escapee:18.- escapees
perpetrate:18.- perpetrating
indemnify:18.- indemnified
watchmaker:18.- watchmakers
blanch:18.- blanched
aether:18.-
affluence:18.-
agave:18.-
backwoods:18.-
batten:18.-
beefy:18.-
beseech:18.-
chutney:18.-
coda:18.-
colonoscopy:18.-
conciliation:18.5
corollary:18.-
cybercrime:18.3
desecration:18.-
didactic:18.-
domestication:18.4
enabler:18.5
engrossing:18.4
ergonomics:18.-
excitable:18.-
formulaic:18.-
frisky:18.-
grisly:18.-
guesswork:18.-
haemorrhage:18.-
handpicked:18.-
huckleberry:18.-
impassable:18.-
impatiently:18.3
individualistic:18.-
insolent:18.-
iridium:18.-
irrefutable:18.-
jovial:18.-
lasso:18.-
lemma:18.-
molybdenum:18.-
nihilism:18.-
nonchalant:18.5
opportune:18.-
orchestration:18.-
pejorative:18.-
phonograph:18.-
planetarium:18.-
portico:18.-
premarital:18.-
procreation:18.-
pyramidal:18.-
replenishment:18.-
sanguine:18.-
saxophonist:18.-
serendipity:18.-
stillborn:18.-
teenaged:18.-
thematically:18.-
unconcerned:18.3
underbelly:18.-
unlisted:18.-
unpredictability:18.-
vulva:18.-
waistband:18.-
wizardry:18.-
woollen:18.-
zonal:18.-
pickpocket:18.- pickpockets
dachshund:18.- dachshunds
positron:18.- positrons
harlot:18.- harlots
optometrist:18.- optometrists
pupa:18.- pupae
memorialize:18.- memorialized memorializing
synchronise:18.- synchronised
reconvene:18.- reconvened
lamentation:18.5 lamentations
integrator:18.- integrators
stewardess:18.- stewardesses
hygienist:18.- hygienists
bole:18.- boles
dovetail:18.- dovetails dovetailed
scamper:18.- scampered scampering
transpire:18.- transpires
inductee:18.- inductees
assuage:18.- assuaged
typist:18.- typists
decriminalize:18.- decriminalized decriminalizing
bluebell:18.- bluebells
currant:18.- currants
supposition:18.- suppositions
extrovert:18.- extroverts
physiologist:18.- physiologists
clamber:18.- clambered clambering
subcontract:18.- subcontracted subcontracting
lodger:18.- lodgers
mollusk:18.- mollusks
generality:18.- generalities
scowl:18.- scowling
drumstick:18.- drumsticks
sprig:18.- sprigs
abatement:18.-
anorexic:18.-
anthropomorphic:18.-
armoury:18.5
arraigned:18.-
beleaguered:18.-
cay:18.5
celibate:18.-
congratulation:18.-
congratulatory:18.-
continuance:18.-
cordless:18.-
countrywide:18.3
darwinism:18.-
deadwood:18.-
deceleration:18.-
dint:18.-
disagreeable:18.-
disembodied:18.-
emaciated:18.-
ergonomic:18.-
especial:18.-
fanaticism:18.-
fireside:18.-
fugue:18.-
glandular:18.-
gutsy:18.4
handiwork:18.-
homicidal:18.-
hyacinth:18.-
intricately:18.-
inwardly:18.-
lanky:18.-
loveless:18.-
lurid:18.5
mesquite:18.-
misnomer:18.-
mobilisation:18.-
mountaintop:18.2
mournful:18.3
obstinate:18.-
optimisation:18.-
paraffin:18.-
periodontal:18.-
petulant:18.-
philology:18.-
pointedly:18.-
punctuality:18.3
rigidly:18.-
sandpaper:18.-
sandstorm:18.-
scurvy:18.-
singly:18.-
sot:18.-
subjugation:18.-
tangential:18.-
thieving:18.-
toga:18.-
transference:18.-
unchanging:18.-
universality:18.-
unsteady:18.-
vestibule:18.-
voluptuous:18.-
wintry:18.-
reenter:18.- reentered reentering
histogram:18.- histograms
exterminator:18.- exterminators
greenback:18.- greenbacks
aspirate:18.- aspirated
oration:18.- orations
hitchhiker:18.- hitchhikers
cranny:18.- crannies
saboteur:18.- saboteurs
slaver:18.- slavers
superconductor:18.- superconductors
reverie:18.- reveries
eardrum:18.- eardrums
reorder:18.- reordering reordered
antihistamine:18.- antihistamines
taxicab:18.- taxicabs
subroutine:18.- subroutines
lemming:18.- lemmings
dimer:18.- dimers
diatribe:18.- diatribes
liaise:18.5 liaising
travail:18.- travails
sprayer:18.- sprayers
plait:18.- plaits plaited
experimenter:18.- experimenters
slosh:18.- sloshing sloshed
timepiece:18.- timepieces
amicably:18.-
askew:18.-
braised:18.-
bulimia:18.3
canter:18.-
carpal:18.-
colonisation:18.-
conferencing:18.3
crudely:18.4
deleterious:18.-
demeanour:18.-
detritus:18.4
disengagement:18.-
divinely:18.-
driftwood:18.-
drivel:18.-
dyslexic:18.-
effeminate:18.-
electrolysis:18.-
emphysema:18.-
excision:18.-
expandable:18.-
foreskin:18.-
genial:18.-
geophysics:18.-
headlong:18.-
hick:18.-
humerus:18.-
iceman:18.3
incestuous:18.-
ironclad:18.-
lather:18.-
lye:18.-
mettle:18.-
militancy:18.-
monochromatic:18.-
motherly:18.-
northernmost:18.-
optically:18.-
ouster:18.-
oxymoron:18.-
palmetto:18.-
phonological:18.-
pinkish:18.-
postoperative:18.-
probationary:18.-
promontory:18.-
relevancy:18.-
roan:18.-
sarcoma:18.-
secretarial:18.-
spillway:18.-
strapless:18.-
stupor:18.-
systolic:18.-
tightrope:18.3
trepidation:18.-
typified:18.-
unanticipated:18.-
unsavory:18.-
unselfish:18.3
unsound:18.-
unverified:18.-
unwashed:18.-
urination:18.-
valedictorian:18.-
vicariously:18.-
workhorse:18.-
yachting:18.-
frond:18.- fronds
necktie:18.- neckties
miscalculation:18.- miscalculations
usurper:18.- usurpers
moccasin:18.- moccasins
enrage:18.- enraging enrages
reenact:18.4 reenacting reenacted
retool:18.- retooled retooling
masterwork:18.- masterworks
choker:18.- chokers
accredit:18.- accrediting
airdrop:18.- airdrops
subsist:18.5 subsisting
fritter:18.- fritters
granary:18.- granaries
transceiver:18.- transceivers
parsnip:18.- parsnips
arranger:18.- arrangers
clack:18.- clacking
reassert:18.- reasserted
scrubber:18.- scrubbers
pigtail:18.- pigtails
imbibe:18.- imbibed imbibing
deregulate:18.- deregulated
repossess:18.- repossessed
polluter:18.- polluters
rhododendron:18.- rhododendrons
scrawl:18.- scrawled
tinkle:18.- tinkling
patrolman:18.- patrolmen
puppeteer:18.- puppeteers
stirrup:18.- stirrups
turnstile:18.- turnstiles
alabaster:18.-
allegro:18.-
anaesthesia:18.-
barium:18.-
bauxite:18.-
carrion:18.-
cellist:18.3
cogent:18.5
comprehensible:18.-
condescension:18.-
corkscrew:18.-
creamer:18.-
dictation:18.-
diction:18.-
epidermis:18.-
evacuees:18.-
faeces:18.-
flabby:18.-
floodgates:18.5
fornication:18.-
gonorrhea:18.-
gregarious:18.-
halibut:18.-
hospitalised:18.-
jaundice:18.-
joyfully:18.-
kibbutz:18.-
larynx:18.-
lithography:18.-
loathsome:18.-
lode:18.-
matriarch:18.-
mauve:18.-
microfilm:18.-
modicum:18.-
mouthwash:18.-
nationalization:18.-
nauseating:18.-
omniscient:18.-
origination:18.-
overpopulation:18.-
primeval:18.5
promiscuity:18.-
purplish:18.-
ravel:18.-
reachable:18.-
revulsion:18.5
rubicon:18.-
sandalwood:18.-
scrawny:18.-
slop:18.-
solvency:18.-
stamens:18.-
stocky:18.-
subsidence:18.-
sullen:18.-
sump:18.-
symbiosis:18.-
taffy:18.-
tantalizing:18.-
tectonics:18.-
tepid:18.-
tripe:18.-
unabated:18.-
unafraid:18.2
unambiguously:18.-
unearned:18.-
unenforceable:18.-
uninhabitable:18.-
unread:18.-
unsaturated:18.-
unsurpassed:18.5
waxy:18.-
wistful:18.5
wolfram:18.-
yule:18.-
grabber:18.- grabbers
abscond:18.- absconded absconding
rottweiler:18.- rottweilers
flit:18.5 flitting
confection:18.5 confections
schoolmate:18.2 schoolmates
libertine:18.- libertines
repairman:18.- repairmen
lessee:18.- lessees
psychoanalyst:18.- psychoanalysts
bricklayer:18.- bricklayers
acclimate:18.- acclimated
neutralise:18.4 neutralised
enliven:18.- enlivened
energise:18.- energised energising
misdirect:18.- misdirected
protrusion:18.5 protrusions
cartwheel:18.- cartwheels
incisor:18.4 incisors
extricate:18.- extricated
disclaim:18.- disclaims
kneecap:18.- kneecaps
teat:18.- teats
androgynous:18.-
animus:18.-
antipathy:18.-
bacillus:18.-
balmy:18.-
barbeque:18.-
binomial:18.-
blinders:18.-
bromide:18.-
citric:18.-
communique:18.-
corroboration:18.-
croquet:18.-
delectable:18.-
demotion:18.-
dreadfully:18.-
elation:18.5
excommunication:18.-
fluorine:18.-
forehand:18.-
grammatically:18.-
gratefully:18.-
gumbo:18.-
homeward:18.3
inane:18.-
industrialisation:18.-
ineptitude:18.-
inshore:18.-
intelligentsia:18.-
interrelated:18.-
labia:18.-
leaved:18.-
leninist:18.-
majorly:18.-
mastectomy:18.-
meteoric:18.-
midair:18.-
militiamen:18.-
miscommunication:18.-
neckline:18.-
nightmarish:18.-
northwards:18.-
obliquely:18.-
operationally:18.-
outermost:18.-
overzealous:18.-
peasantry:18.-
porosity:18.-
prejudicial:18.-
preponderance:18.-
putrid:18.-
retrial:18.-
ritualistic:18.-
rollback:18.-
rusk:18.-
scoliosis:18.-
separatism:18.-
skeet:18.-
snapdragon:18.-
sorrowful:18.-
stopover:18.3
tracksuit:18.2
tufted:18.-
tumult:18.-
uninitiated:18.-
uninspired:18.-
unrestrained:18.-
unsanitary:18.-
untoward:18.-
uppermost:18.-
vasectomy:18.-
verdant:18.-
waistline:18.-
weatherman:18.-
woolen:18.-
penalise:18.3 penalised
catamaran:18.- catamarans
dogfight:18.- dogfights
cultivator:18.- cultivators
generalisation:18.3 generalisations
hauler:18.- haulers
preempt:18.- preempted
ameliorate:18.- ameliorated
phosphor:18.- phosphors
leotard:18.- leotards
untangle:18.4 untangling
litigant:18.- litigants
publican:18.- publicans
underling:18.- underlings
crisscross:18.- crisscrossed crisscrossing
gunslinger:18.- gunslingers
logarithm:18.- logarithms
intermingle:18.- intermingled intermingling
bluster:18.- blustering
timberland:18.- timberlands
retry:18.- retried
flout:18.- flouting flouted
camellia:18.- camellias
quasar:18.- quasars
parlay:18.- parlayed
stymie:18.- stymied
troubadour:18.- troubadours
mutilate:18.- mutilating
overburden:18.- overburdened
aberrant:18.-
absinthe:18.-
acetaminophen:18.-
adamantly:18.-
administratively:18.-
ageless:18.3
anachronistic:18.-
anatomically:18.-
annoyingly:18.-
answerable:18.-
apropos:18.-
asymptotic:18.-
bedlam:18.-
bibliographic:18.-
bloodless:18.-
brackish:18.-
burlap:18.-
catalysis:18.-
centralization:18.-
changeover:18.-
cleverness:18.4
coagulation:18.-
coldly:18.-
colloquially:18.5
congruent:18.-
contributory:18.-
dateline:18.-
dauntless:18.-
dialectic:18.-
disorientation:18.-
diurnal:18.-
divisible:18.-
domineering:18.-
emblazoned:18.-
environmentalism:18.-
equalization:18.-
fabulously:18.4
faithless:18.-
falsetto:18.-
flabbergasted:18.-
fuchsia:18.-
globular:18.-
headstrong:18.4
humongous:18.-
hunchback:18.-
hyperspace:18.-
hypo:18.-
inalienable:18.-
incongruous:18.5
innkeeper:18.-
insufficiency:18.-
interdependence:18.-
interleukin:18.-
lethargy:18.4
lifeblood:18.-
littoral:18.-
madhouse:18.-
maelstrom:18.5
marchers:18.-
minty:18.-
moldy:18.-
moll:18.-
monorail:18.-
nationalised:18.-
nonviolence:18.-
oboe:18.-
ochre:18.-
opulence:18.5
palpitations:18.-
pandemonium:18.-
patronising:18.5
personable:18.-
perturbed:18.-
platypus:18.-
profitably:18.-
pyre:18.5
recidivism:18.-
repeatable:18.-
roadhouse:18.-
ruinous:18.3
saintly:18.-
seltzer:18.-
skyward:18.3
squalor:18.-
stabilisation:18.-
steadfastly:18.-
stubby:18.-
subterfuge:18.-
surreptitiously:18.5
tacitly:18.5
tardy:18.-
threefold:18.-
trapeze:18.-
triangulation:18.-
unconsciousness:18.-
unconvincing:18.4
uncooked:18.-
undaunted:18.4
undeserved:18.-
unsaid:18.-
unsurprising:18.-
velvety:18.-
vim:18.-
woeful:18.-
yardstick:18.-
localize:18.- localizing
miscarry:18.- miscarried
bishopric:18.- bishoprics
actuate:18.- actuated
infest:18.- infesting
demagogue:18.- demagogues
bogie:18.- bogies
gooseberry:18.- gooseberries
grovel:18.- grovelling groveling
tapeworm:18.- tapeworms
discontinuity:18.- discontinuities
blubber:18.5 blubbering
ail:18.- ails
intercede:18.- interceded
rationalist:18.- rationalists
persimmon:18.- persimmons
cretin:18.- cretins
visualise:18.- visualised
segue:18.- segues
fungicide:18.- fungicides
outwit:18.- outwitted
aftertaste:18.-
ambiance:18.-
authentically:18.-
bathrobe:18.-
biathlon:18.-
bothersome:18.3
casement:18.-
catnip:18.-
causative:18.-
cesspool:18.-
chalky:18.-
congestive:18.-
cupola:18.-
despondent:18.-
dishonorable:18.-
dopey:18.-
easel:18.-
eastwards:18.-
enormity:18.-
extramarital:18.-
farina:18.-
fearlessly:18.-
fete:18.5
formalism:18.-
fortuitous:18.-
freestanding:18.-
frenetic:18.-
gangrene:18.-
gluttony:18.-
granddad:18.1
grist:18.-
hangman:18.-
haughty:18.5
headmistress:18.5
headteacher:18.1
horseradish:18.-
hypoglycemia:18.-
immeasurably:18.-
imprecise:18.-
indigent:18.-
intramural:18.-
invulnerable:18.-
irreconcilable:18.-
jawbone:18.-
jittery:18.-
judicious:18.-
laudable:18.-
liberalisation:18.-
liftoff:18.-
logarithmic:18.-
loudness:18.-
militarized:18.-
moorland:18.-
naively:18.4
narcissus:18.-
ophthalmic:18.-
ostentatious:18.-
patina:18.-
perspiration:18.3
pontifical:18.-
prostrate:18.5
pushover:18.-
quicksand:18.-
refreshingly:18.4
representational:18.-
republicanism:18.-
rickety:18.5
ricotta:18.-
saddens:18.-
sappy:18.-
sepulchre:18.-
solenoid:18.-
splendidly:18.-
squaw:18.-
striptease:18.-
sustainably:18.4
synergistic:18.-
thermally:18.-
trachea:18.-
transitory:18.-
transparently:18.-
treasonous:18.-
tribalism:18.-
unattached:18.-
unmanageable:18.4
unmoved:18.-
uplifted:18.2
upshot:18.-
upsurge:18.-
vivacious:18.-
warlike:18.-
framer:18.- framers
salivate:18.4 salivating
bobbin:18.- bobbins
guppy:18.- guppies
emote:18.- emotes
alarmist:18.- alarmists
pushup:18.- pushups
micrometer:18.3 micrometers
postmark:18.- postmarked
earthwork:18.- earthworks
petiole:18.- petioles
tumbleweed:18.- tumbleweeds
cosponsor:18.- cosponsors cosponsored
boggle:18.- boggles
episcopalian:18.- episcopalians
revolutionise:18.3 revolutionised
chiller:18.- chillers
blotch:18.- blotches
curio:18.- curios
liberalize:18.- liberalized liberalizing
gyroscope:18.- gyroscopes
imitator:18.- imitators
stowaway:18.- stowaways
squawk:18.- squawking
marsupial:18.- marsupials
plover:18.- plovers
colonialist:18.- colonialists
cockatoo:18.- cockatoos
gurgle:18.- gurgling
zoologist:18.5 zoologists
proclivity:18.- proclivities
ably:18.-
abortive:18.-
artfully:18.-
baptismal:18.-
beeswax:18.-
bight:18.-
bilge:18.-
breaststroke:18.-
camber:18.-
cartography:18.-
cataclysmic:18.-
catharsis:18.-
cerebellum:18.-
cohabitation:18.-
collapsible:18.-
contractually:18.5
contravention:18.-
deprecated:18.-
dicey:18.-
disobedient:18.-
distantly:19.-
dizzying:19.-
downtrodden:19.-
drowsiness:19.-
dutifully:19.4
egress:19.-
enrol:19.3
excretion:19.-
exegesis:19.-
flavorful:19.-
galena:19.-
gamecocks:19.-
gravitation:19.3
honeysuckle:19.-
houseboat:19.-
hypothalamus:19.-
inimitable:19.-
jealously:19.3
jumpy:19.-
layover:19.-
loath:19.-
loopy:19.-
manifestly:19.-
matchbox:19.-
metamorphic:19.-
mongoose:19.-
motility:19.-
naysayers:19.-
obsolescence:19.-
ordinal:19.-
penile:19.-
resplendent:19.-
rhythmically:19.-
roomy:19.-
signet:19.-
spastic:19.-
strangeness:19.-
strenuously:19.-
swordfish:19.-
terse:19.-
thermonuclear:19.-
timeliness:19.3
traitorous:19.-
triumphantly:19.-
trustworthiness:19.-
unadulterated:19.5
undeclared:19.-
undergrowth:19.-
unseemly:19.-
unsympathetic:19.-
unyielding:19.-
urbanized:19.-
wale:19.-
wilfully:19.-
yeshiva:19.-
zany:19.4
bushman:19.- bushmen
boatman:19.- boatmen
woodwind:19.- woodwinds
anachronism:19.- anachronisms
forger:19.- forgers
unbutton:19.- unbuttoned
mugger:19.- muggers
spatter:19.- spattered
seafarer:19.- seafarers
disburse:19.- disbursed
functionary:19.- functionaries
proffer:19.- proffered
boater:19.- boaters
adornment:19.5 adornments
optician:19.- opticians
assail:19.- assailed
wattle:19.- wattles
parakeet:19.- parakeets
discolor:19.- discolored
pontificate:19.- pontificating
fishnet:19.- fishnets
multivitamin:19.- multivitamins
interject:19.4 interjected
mollusc:19.- molluscs
abalone:19.-
accosted:19.-
adjournment:19.-
affable:19.-
alarmingly:19.-
apocryphal:19.-
arguable:19.-
avowed:19.-
baldness:19.-
beekeeping:19.-
bisexuality:19.-
bismuth:19.-
bitters:19.-
biweekly:19.-
bizarrely:19.-
bulbous:19.-
butternut:19.-
counterweight:19.-
curable:19.-
curative:19.-
cushy:19.-
darkroom:19.4
decentralised:19.-
desirability:19.-
deuterium:19.-
disenchanted:19.-
downwind:19.-
enthralling:19.-
fib:19.-
fossilized:19.-
glitz:19.5
godlike:19.-
gravestone:19.3
gridiron:19.-
hoarse:19.-
illegality:19.-
imperious:19.-
industrialised:19.-
infanticide:19.-
inordinate:19.-
insensitivity:19.-
insincere:19.-
insubordination:19.4
isotopic:19.-
leeward:19.-
lustful:19.-
lustrous:19.-
macroscopic:19.-
nationalisation:19.-
nonverbal:19.-
overprotective:19.-
panache:19.-
pathetically:19.-
pedantic:19.3
phallic:19.-
phonology:19.-
pickings:19.-
polymeric:19.-
prescient:19.-
procurator:19.-
purebred:19.-
reefer:19.-
resiliency:19.-
salivary:19.5
sanitarium:19.-
sauerkraut:19.-
sedimentation:19.-
slinky:19.-
slipknot:19.-
spellbound:19.3
spiel:19.-
spunk:19.-
stethoscope:19.-
strident:19.-
swank:19.-
tubby:19.-
twill:19.-
ubiquity:19.-
unaccountable:19.-
underfoot:19.-
unevenly:19.-
unknowable:19.-
unreachable:19.-
unsealed:19.-
upswing:19.-
urbanisation:19.-
vastness:19.-
deflector:19.- deflectors
somersault:19.4 somersaults
contusion:19.- contusions
pulverize:19.- pulverized
switcher:19.- switchers
zit:19.- zits
amble:19.- ambling ambled
deform:19.- deforming
hyperlink:19.- hyperlinks
diorama:19.- dioramas
guzzle:19.- guzzling
wooly:19.- woolies
watercourse:19.- watercourses
megabyte:19.- megabytes
preteen:19.- preteens
abattoir:19.- abattoirs
swaddle:19.- swaddling swaddled
restorer:19.- restorers
spline:19.- splines
holdout:19.- holdouts
hotelier:19.5 hoteliers
urologist:19.- urologists
vaporizer:19.- vaporizers
footman:19.- footmen
entrap:19.- entrapped
imperil:19.- imperiled
ruffian:19.- ruffians
antiquary:19.- antiquaries
abacus:19.-
acetic:19.-
agape:19.-
aimless:19.4
ambrosia:19.-
amoral:19.-
anise:19.-
argumentation:19.-
asphyxiation:19.-
backstroke:19.-
balsam:19.-
barbell:19.-
broiler:19.-
celluloid:19.-
cilia:19.-
cirrus:19.-
colic:19.-
conjugal:19.-
courageously:19.-
crawfish:19.-
dandruff:19.-
deductive:19.-
diphtheria:19.3
disturbingly:19.-
easygoing:19.2
epidermal:19.-
erratically:19.-
farcical:19.5
featherweight:19.-
frankfurter:19.-
gipsy:19.-
greyish:19.-
grog:19.-
halcyon:19.-
harshness:19.-
hotness:19.-
insolence:19.-
instigation:19.-
irresponsibility:19.-
jamboree:19.-
letdown:19.-
libretto:19.-
lox:19.-
marshy:19.-
matriculation:19.-
mercifully:19.-
minutiae:19.4
octagonal:19.-
operable:19.-
orgasmic:19.-
outclassed:19.-
pacifism:19.-
postnatal:19.-
preferentially:19.-
proportionality:19.-
proportionately:19.-
provident:19.-
pubescent:19.-
rajah:19.-
reconsideration:19.-
recursion:19.-
reportage:19.-
reviled:19.-
roebuck:19.-
scheduler:19.-
shakedown:19.-
shamefully:19.-
shimmy:19.-
shoestring:19.-
staphylococcus:19.-
stylistically:19.4
subjectively:19.-
subsumed:19.-
thereabouts:19.-
thermos:19.-
tinsel:19.-
tortuous:19.-
triumphal:19.-
uncooperative:19.-
undisciplined:19.-
uninjured:19.-
unobstructed:19.-
unobtrusive:19.5
unwitting:19.-
upholstered:19.-
vulgarity:19.-
wanderlust:19.-
wattage:19.-
weightless:19.-
yucca:19.-
admonition:19.- admonitions
hermaphrodite:19.- hermaphrodites
rasp:19.- rasping
rhizome:19.- rhizomes
abductor:19.- abductors
apportion:19.- apportioned
gerbil:19.- gerbils
drench:19.- drenching
biochemist:19.- biochemists
rehire:19.- rehired
redeploy:19.- redeployed
debater:19.- debaters
caseload:19.- caseloads
centralize:19.- centralizing
augur:19.- augurs
hussar:19.- hussars
broomstick:19.- broomsticks
opossum:19.- opossums
howler:19.- howlers
cajole:19.- cajoled cajoling
hunker:19.- hunkered
galvanize:19.- galvanizing
abutment:19.- abutments
accursed:19.-
afterglow:19.-
aghast:19.5
amoeba:19.-
antimatter:19.-
autonomously:19.5
bedridden:19.-
cataclysm:19.-
chaise:19.-
clairvoyant:19.-
coldness:19.-
coleslaw:19.-
committal:19.-
conniving:19.-
contemptuous:19.5
cosmetology:19.-
counterintelligence:19.-
cranium:19.-
crystallization:19.5
dastardly:19.-
deadpan:19.-
dewy:19.-
dilly:19.-
discontinuous:19.-
elongation:19.-
enthused:19.-
escapism:19.-
exasperation:19.-
expropriation:19.-
extruded:19.-
fallacious:19.-
fastidious:19.-
fealty:19.-
filial:19.3
flaccid:19.-
flagpole:19.-
gastronomy:19.-
genteel:19.-
glib:19.-
glorification:19.-
hairdressing:19.-
hiphop:19.1
histamine:19.-
humanely:19.-
impregnable:19.-
impressionism:19.3
indecency:19.-
inebriated:19.-
inexorably:19.5
insipid:19.-
intercollegiate:19.-
interdependent:19.-
leaded:19.-
mammography:19.-
maneuverability:19.-
mesmerising:19.-
mistrial:19.-
moorings:19.-
mossy:19.-
muslin:19.-
myopic:19.-
nape:19.-
noncommercial:19.-
nondescript:19.4
outbid:19.-
outgrowth:19.-
pliable:19.-
prewar:19.-
prognostic:19.-
proviso:19.-
puffer:19.-
raspy:19.-
recuperation:19.5
referential:19.-
renunciation:19.-
repute:19.4
rucksack:19.-
sacrilege:19.-
safekeeping:19.-
schoolyard:19.-
scruples:19.-
selfishly:19.-
sorbet:19.-
spiny:19.-
straightaway:19.-
strainer:19.-
surefire:19.-
timbre:19.-
torrid:19.-
traumatised:19.-
unabridged:19.-
unbearably:19.-
undeserving:19.-
unkempt:19.-
unmitigated:19.-
unneeded:19.-
upmarket:19.-
uric:19.-
worthiness:19.-
yore:19.-
organelle:19.- organelles
memorise:19.2 memorised
reverberation:19.5 reverberations
simpleton:19.- simpletons
maintainer:19.- maintainers
florin:19.- florins
thresh:19.- threshing
gawk:19.- gawking
keystroke:19.3 keystrokes
yuppie:19.- yuppies
deceiver:19.- deceivers
flapper:19.- flappers
supplication:19.- supplications
autocrat:19.- autocrats
herdsman:19.- herdsmen
weakling:19.- weaklings
sublet:19.- subletting
marionette:19.- marionettes
churchman:19.- churchmen
monarchist:19.- monarchists
junker:19.- junkers
colonizer:19.- colonizers
pincer:19.- pincers
alleviation:19.-
anchorman:19.3
applesauce:19.-
asthmatic:19.-
bazooka:19.-
bewilderment:19.3
bighorn:19.-
blankly:19.-
bombastic:19.-
brocade:19.-
carapace:19.-
checkbook:19.-
competently:19.-
cordially:19.-
corporeal:19.-
crud:19.-
cybernetic:19.-
cyrillic:19.-
decapitation:19.-
declarative:19.-
demonstrable:19.-
demonstrative:19.-
discontinuation:19.-
dismemberment:19.-
drawstring:19.-
dutiful:19.4
earplugs:19.-
earshot:19.-
eke:19.-
elitism:19.-
factional:19.-
flatbed:19.-
footbridge:19.-
forceps:19.-
frothy:19.-
gallium:19.-
gantry:19.-
gaslight:19.-
grudgingly:19.-
headroom:19.-
impeccably:19.5
impulsively:19.-
inedible:19.-
infinitesimal:19.-
isolationist:19.-
jubilant:19.-
karat:19.-
liposuction:19.-
liven:19.-
lowdown:19.-
mammary:19.-
menopausal:19.-
millstone:19.-
mimicry:19.-
mitre:19.-
moonlit:19.-
multiracial:19.-
nimrod:19.-
offhand:19.3
okra:19.-
optometry:19.-
panicky:19.-
parser:19.-
pensive:19.-
pinion:19.-
plenipotentiary:19.-
preppy:19.-
shiner:19.-
sidetracked:19.-
skiff:19.-
skittish:19.-
sluice:19.-
smokeless:19.-
solidity:19.3
squeamish:19.-
stockade:19.-
stoicism:19.5
strontium:19.-
thermoplastic:19.-
thickly:19.3
tussle:19.-
unaided:19.-
unbecoming:19.-
unmistakably:19.3
unrealized:19.-
unworkable:19.-
valiantly:19.-
verandah:19.4
virology:19.-
wastage:19.-
waterline:19.-
weariness:19.-
wholeness:19.-
legionnaire:19.- legionnaires
popularise:19.3 popularised
belch:19.- belching
satyr:19.- satyrs
exorcise:19.- exorcised
cockle:19.- cockles
waster:19.- wasters
infantryman:19.- infantrymen
taillight:19.- taillights
sycophant:19.- sycophants
gradation:19.- gradations
overspend:19.- overspending
bamboozle:19.- bamboozled
intertwine:19.- intertwining
pragmatist:19.- pragmatists
scrutinise:19.4 scrutinised
terrorise:19.- terrorising terrorised
acceptability:19.-
adjudged:19.-
alb:19.-
architecturally:19.-
assertiveness:19.-
astride:19.-
autocracy:19.-
bestiality:19.-
biracial:19.-
bodice:19.-
brainy:19.-
butane:19.-
calcite:19.-
chamomile:19.-
childbearing:19.-
classless:19.-
contrition:19.-
counterclockwise:19.-
crockery:19.-
dais:19.-
degeneracy:19.-
disloyalty:19.-
escarpment:19.-
extrinsic:19.-
farthing:19.-
finality:19.-
forebears:19.-
forestall:19.-
gentlemanly:19.-
glycerin:19.-
grayish:19.-
gymnastic:19.3
hashish:19.-
hematology:19.-
heroically:19.-
impolite:19.3
insomniac:19.-
ionized:19.-
irrelevance:19.-
leathery:19.-
lisle:19.-
loam:19.-
maidenhead:19.-
masque:19.-
masseuse:19.-
metronome:19.-
militaristic:19.-
mimicked:19.-
mirth:19.-
mitosis:19.-
moonstone:19.-
nimbus:19.-
ostracized:19.-
paintbrush:19.3
plausibly:19.4
plucky:19.-
prohibitively:19.4
puller:19.-
queasy:19.-
quiche:19.-
rapprochement:19.-
reappearance:19.-
recompense:19.-
refutation:19.-
remiss:19.-
reticent:19.-
rheumatism:19.-
scintillating:19.-
selflessness:19.-
silken:19.-
slippage:19.-
slowness:19.-
smattering:19.5
spongy:19.-
stragglers:19.-
tapioca:19.-
tendrils:19.-
ticklish:19.-
tulle:19.-
unconvinced:19.-
underclass:19.-
unpopularity:19.-
unquestionable:19.-
unreadable:19.-
variegated:19.-
vehement:19.-
vinaigrette:19.-
wallop:19.-
whet:19.-
yesteryear:19.-
immunize:19.- immunized
petunia:19.- petunias
infiltrator:19.- infiltrators
genealogist:19.- genealogists
handrail:19.3 handrails
boxcar:19.- boxcars
unscrew:19.- unscrewed
jibe:19.- jibes
satiate:19.- satiated
madrigal:19.- madrigals
guardrail:19.- guardrails
presuppose:19.5 presupposes
splay:19.- splayed
baste:19.- basting
hedgerow:19.- hedgerows
impel:19.- impelled
incapacitate:19.- incapacitating
overplay:19.- overplayed
returnee:19.- returnees
clobber:19.- clobbered
scrunch:19.- scrunched
pilfer:19.- pilfering pilfered
earmark:19.- earmarks
lozenge:19.- lozenges
amply:19.4
annealing:19.-
antithetical:19.5
aromatherapy:19.-
attestation:19.-
cacophony:19.-
capitalistic:19.-
circumscribed:19.-
collation:19.-
confidentially:19.-
cooperatively:19.-
customarily:19.-
drudge:19.-
encapsulation:19.-
enchantress:19.-
etiology:19.-
expediency:19.-
eyesore:19.-
facile:19.-
fatherless:19.-
fittingly:19.-
groggy:19.-
guano:19.-
guava:19.-
homogeneity:19.-
huntress:19.-
implacable:19.-
infirm:19.-
kerb:19.-
lengthwise:19.-
linoleum:19.-
lyre:19.-
magnanimous:19.5
maniacal:19.-
materialist:19.-
miniscule:19.-
misdirection:19.-
multicolored:19.-
mystified:19.-
narc:19.-
necromancer:19.-
notional:19.-
obverse:19.-
offing:19.-
offstage:19.-
overlying:19.-
palatial:19.-
parley:19.-
paucity:19.-
peculiarly:19.-
pelagic:19.-
phenomenally:19.4
phonics:19.-
physiologically:19.5
pithy:19.-
placental:19.-
pullover:19.2
raster:19.-
reassessment:19.-
reprocessing:19.-
repulsion:19.-
resurgent:19.-
rubbery:19.-
seditious:19.-
shortsighted:19.-
sinker:19.-
storeroom:19.-
swig:19.-
taxidermy:19.-
thankless:19.-
triceps:19.-
unappealing:19.-
uncivilized:19.-
undoubted:19.-
unpatriotic:19.-
unrepentant:19.-
untidy:19.2
useable:19.-
veep:19.-
vitals:19.-
washable:19.-
wetness:19.-
womanizer:19.-
woodbine:19.-
rightist:19.- rightists
defecate:19.- defecating
treetop:19.- treetops
cormorant:19.- cormorants
demerit:19.- demerits
peppercorn:19.- peppercorns
molt:19.- molting
swindler:19.- swindlers
eviscerate:19.- eviscerated
terrarium:19.- terraria
moisten:19.- moistened
stillbirth:19.- stillbirths
spiritualist:19.- spiritualists
tubercle:19.- tubercles
adulterer:19.- adulterers
ensnare:19.- ensnared
adulation:19.-
aforesaid:19.-
antiwar:19.-
aphasia:19.-
aphrodisiac:19.-
backstabbing:19.-
backstop:19.-
bimonthly:19.-
binocular:19.-
briskly:19.-
caddie:19.-
cellophane:19.-
chrysalis:19.5
clumsily:19.-
convalescent:19.-
crone:19.-
crystallography:19.-
discordant:19.-
distrustful:19.-
downy:19.-
dualism:19.-
embittered:19.-
fatherly:19.-
faultless:19.-
frizzy:19.-
garbled:19.-
hallucinogenic:19.-
humbug:19.3
impetuous:19.-
inadequately:19.-
indisputably:19.-
inky:19.-
interdiction:19.-
jaunt:19.-
legation:19.-
letterhead:19.-
levity:19.-
malfeasance:19.-
mechanistic:19.-
misappropriation:19.-
mishandling:19.-
mummified:19.-
newness:19.-
olympiad:19.3
paneling:19.-
passivity:19.-
plinth:19.-
productively:19.-
prosaic:19.-
proscribed:19.-
pyrotechnics:19.-
quandary:19.-
rationalism:19.-
remorseful:19.5
reprogramming:19.-
reticence:19.-
reversion:19.-
scrip:19.-
scruff:19.-
seafaring:19.-
sexiness:19.-
siesta:19.-
speedometer:19.-
squalid:19.-
stringed:19.-
styx:19.-
subordination:19.-
sweltering:19.-
themself:19.-
unabashed:19.-
unencumbered:19.5
unfilled:19.-
unionization:19.-
unjustifiable:19.-
unnaturally:19.-
vegetarianism:19.-
vicarious:19.-
villainy:19.-
virtuosity:19.5
virulence:19.-
vizier:19.-
whimsy:19.-
wormwood:19.-
zircon:19.-
gargle:19.- gargling
reallocate:19.- reallocated
disassociate:19.- disassociated
emplacement:19.- emplacements
dictum:19.- dicta
hydrangea:19.- hydrangeas
leaven:19.5 leavened
peon:19.- peons
soundproof:19.- soundproofing
simile:19.- similes
underarm:19.- underarms
upstage:19.- upstaged
flunk:19.2 flunked
gynaecologist:19.- gynaecologists
miscreant:19.- miscreants
vocalization:19.- vocalizations
anther:19.- anthers
satirize:19.- satirizing satirized
acoustical:19.-
amateurish:19.-
angora:19.-
appetizing:19.-
bast:19.-
bloodshot:19.-
bronchial:19.-
brownstone:19.-
burka:19.-
butterscotch:19.-
caboose:19.-
caesarean:19.-
cesarean:19.-
clearinghouse:19.-
concurrency:19.-
confidante:19.-
courtly:19.-
cutlass:19.-
cybernetics:19.-
decriminalization:19.-
diametrically:19.-
drinkable:19.3
enumeration:19.-
evocation:19.-
existentialism:19.-
fibula:19.-
flippant:19.-
gingerly:19.-
grouchy:19.-
guaranty:19.-
gusty:19.-
heaviness:19.-
hedonism:19.-
hereof:19.-
heretofore:19.-
immemorial:19.-
inflected:19.-
infotainment:19.-
knell:19.-
linesman:19.-
maltreatment:19.-
mandrake:19.-
memorization:19.-
nary:19.-
nocturne:19.-
nongovernmental:19.-
pert:19.-
prophylactic:19.-
prophylaxis:19.-
pullout:19.-
rococo:19.-
scantily:19.-
sepals:19.-
serialized:19.-
shaykh:19.-
slaw:19.-
steeplechase:19.-
sternly:19.-
stopwatch:19.3
sulphate:19.-
tactful:19.4
tamarind:19.-
theism:19.-
theocracy:19.-
theoretic:19.-
transfiguration:19.-
trellis:19.-
truthfulness:19.3
typescript:19.-
undersized:19.-
understaffed:19.-
unflinching:19.-
uninhibited:19.-
unmodified:19.-
unpretentious:19.-
vagaries:19.-
vermouth:19.-
viewfinder:19.-
whitefish:19.-
workbench:19.3
divisor:19.- divisors
traumatize:19.- traumatizing
directorship:19.- directorships
cetacean:19.- cetaceans
enjoin:19.- enjoined
feeler:19.- feelers
tormentor:19.- tormentors
torturer:19.- torturers
jangle:19.- jangling
transgress:19.- transgressed
dowel:19.- dowels
shoplifter:19.3 shoplifters
tannery:19.- tanneries
expropriate:19.- expropriated
bleat:19.- bleating
celebrant:19.- celebrants
arachnid:19.- arachnids
morpheme:19.- morphemes
acquit:19.-
admixture:19.-
albumin:19.-
aline:19.-
anguished:19.-
anthracite:19.-
artifice:19.5
audibly:19.-
bidet:19.-
biophysics:19.-
bookworm:19.-
bung:19.-
caffeinated:19.-
cannery:19.-
changeling:19.-
chargeable:19.-
corduroy:19.-
counterculture:19.-
decryption:19.-
detoxification:19.-
diplomatically:19.-
droll:19.-
drudgery:19.5
electrocution:19.-
erg:19.-
eucharistic:19.-
fallopian:19.-
fistful:19.-
flatulence:19.-
foetal:19.-
forgetfulness:19.-
garish:19.-
healthily:19.-
hedonistic:19.-
hooch:19.-
hysterics:19.-
injurious:19.-
interminable:19.-
keratin:19.-
lobed:19.-
magnetized:19.-
mastiff:19.-
melodious:19.5
miffed:19.-
mismanaged:19.-
morbidly:20.-
naivety:20.4
nastiness:20.-
nonchalantly:20.5
onetime:20.-
orthography:20.-
pageantry:20.-
parallelism:20.-
penitent:20.-
phlegm:20.-
possessor:20.4
precipitous:20.-
profiteering:20.-
prude:20.-
randomised:20.-
rapier:20.-
redirection:20.-
reputedly:20.-
riverbed:20.-
rood:20.-
roundly:20.-
sacramental:20.-
sanctimonious:20.-
sardonic:20.-
sequencer:20.-
solvable:20.-
sorrel:20.-
southwards:20.-
spanner:20.-
specialisation:20.-
spiritualism:20.-
staccato:20.4
subatomic:20.-
tatters:20.-
tenderloin:20.-
thymus:20.-
tidewater:20.-
tomcat:20.-
unappreciated:20.-
uncaring:20.-
uncharacteristic:20.3
uncommonly:20.-
usefully:20.-
vagueness:20.-
wherewithal:20.-
workweek:20.-
strafe:20.- strafing
colonnade:20.- colonnades
nanosecond:20.- nanoseconds
brigand:20.- brigands
hallucinogen:20.- hallucinogens
egret:20.- egrets
mealtime:20.- mealtimes
sidewall:20.- sidewalls
holdover:20.- holdovers
patronise:20.5 patronised
balustrade:20.- balustrades
silkworm:20.- silkworms
befit:20.- befits
ovulate:20.- ovulating
absenteeism:20.-
ajar:20.-
apogee:20.-
ashy:20.-
backboard:20.-
banyan:20.-
barnyard:20.-
begrudge:20.-
belatedly:20.-
bookish:20.3
brutish:20.-
busily:20.-
byline:20.-
caw:20.-
ceaseless:20.4
charmingly:20.-
chinchilla:20.-
conflagration:20.-
congenial:20.-
constriction:20.-
credibly:20.4
crozier:20.-
cumulus:20.-
decathlon:20.-
derangement:20.-
despotic:20.-
doghouse:20.-
dropper:20.-
expansionist:20.-
figment:20.-
firmament:20.-
fondant:20.-
foolhardy:20.-
gaiety:20.3
generically:20.-
genitive:20.-
glycerol:20.-
grimly:20.-
gutless:20.-
haywire:20.-
heredity:20.-
hymen:20.-
inaccurately:20.-
inexhaustible:20.4
inexorable:20.5
infinitive:20.2
irregularity:20.-
leapfrog:20.-
linker:20.-
lovemaking:20.-
magnetically:20.4
marksmanship:20.-
masterfully:20.-
militarization:20.-
minimization:20.-
moribund:20.5
mulatto:20.-
musicianship:20.-
needlework:20.-
nominative:20.-
nougat:20.-
nullification:20.-
numeracy:20.-
nuptial:20.-
obligate:20.-
obstetric:20.-
pacification:20.-
personalization:20.4
pluralistic:20.-
poetical:20.-
poltergeist:20.-
promissory:20.-
pythagorean:20.-
qualitatively:20.-
ragtime:20.-
recliner:20.-
remoteness:20.-
sadism:20.-
saki:20.-
scrupulous:20.-
sectarianism:20.-
semicircular:20.-
shortcoming:20.-
showmanship:20.-
smock:20.-
staph:20.-
starchy:20.-
statuary:20.-
stoneware:20.-
suffused:20.-
tactician:20.-
torturous:20.4
transmutation:20.-
unassisted:20.4
undergarments:20.-
unsatisfying:20.-
unsophisticated:20.-
unspoiled:20.-
vermillion:20.-
vitriolic:20.-
watercraft:20.-
waterlogged:20.-
wisteria:20.-
brier:20.- briers
choreograph:20.- choreographing
roadrunner:20.- roadrunners
sedge:20.- sedges
jeopardise:20.3 jeopardised
obit:20.- obits
zinger:20.- zingers
blackhead:20.- blackheads
newsman:20.- newsmen
stratagem:20.- stratagems
sympathiser:20.- sympathisers
debase:20.- debased
diatom:20.- diatoms
terabyte:20.- terabytes
lilt:20.- lilting
conquistador:20.- conquistadors
fencer:20.- fencers
armrest:20.- armrests
selectman:20.- selectmen
layperson:20.- laypeople
harmonise:20.- harmonised
addled:20.-
aftershave:20.-
antifreeze:20.-
asinine:20.-
bawdy:20.-
bemused:20.-
boozer:20.-
bramble:20.-
burnished:20.-
butchery:20.-
claustrophobia:20.4
computationally:20.-
concurrence:20.5
conspiratorial:20.-
cornucopia:20.-
demure:20.-
disinterest:20.-
dogwood:20.-
dustbin:20.2
embalming:20.-
embezzled:20.-
encyclopedic:20.-
estrangement:20.-
ethnology:20.-
extenuating:20.-
fallible:20.-
furtherance:20.-
futon:20.-
gangland:20.-
godson:20.-
gravelly:20.-
grizzled:20.-
halfpenny:20.-
harmoniously:20.-
heartening:20.-
hermetic:20.5
hippopotamus:20.-
hod:20.-
hurtling:20.-
infielder:20.-
inhumanity:20.-
initialization:20.-
inoffensive:20.-
inscrutable:20.5
irrationally:20.-
irrepressible:20.-
knitwear:20.-
leninism:20.-
lovebirds:20.-
maxillary:20.-
misconstrued:20.-
miser:20.-
myopia:20.-
myrrh:20.-
nakedness:20.-
obfuscation:20.-
parsonage:20.-
perfectionism:20.-
periodicity:20.-
portmanteau:20.-
postural:20.5
puritanical:20.5
pyrite:20.-
reedy:20.-
repudiation:20.-
rheumatic:20.-
ridiculousness:20.-
rostrum:20.-
sagebrush:20.-
sanctification:20.-
shapely:20.-
shellac:20.-
sleepiness:20.-
soundness:20.-
starkly:20.-
stealthily:20.-
suds:20.4
tastefully:20.-
tryst:20.-
turpentine:20.-
twang:20.-
typesetting:20.-
underpass:20.-
undeterred:20.-
unhappily:20.-
unoriginal:20.-
unpalatable:20.-
unwillingly:20.-
upwardly:20.-
vanadium:20.-
vernal:20.-
vibrato:20.-
walleye:20.-
wickedly:20.4
wordy:20.-
wraparound:20.-
cartographer:20.- cartographers
sensitize:20.- sensitized
resubmit:20.- resubmitted
lampoon:20.- lampooned
minuet:20.- minuets
caulk:20.- caulking
sparkler:20.- sparklers
terrapin:20.- terrapins
disincentive:20.- disincentives
wavelet:20.- wavelets
footfall:20.- footfalls
yodel:20.- yodeling
abrogate:20.- abrogated
highwayman:20.- highwaymen
stepchild:20.- stepchildren
barbiturate:20.- barbiturates
dehydrate:20.- dehydrating
reorganise:20.3 reorganised
caseworker:20.- caseworkers
miniskirt:20.- miniskirts
acrimonious:20.-
anarchic:20.5
barometric:20.-
beguiling:20.4
bidirectional:20.-
chaparral:20.-
chivalrous:20.-
computerised:20.-
conformist:20.-
contemptible:20.-
contorted:20.-
dependability:20.-
dereliction:20.-
dissension:20.5
distributive:20.-
dour:20.-
efficacious:20.-
entrails:20.-
eroticism:20.-
exhilaration:20.4
extrapolation:20.-
febrile:20.-
freakish:20.-
galvanised:20.-
guttural:20.-
handedness:20.-
hypertext:20.-
illegible:20.-
impertinent:20.-
incised:20.-
indefatigable:20.-
individualist:20.-
intravenously:20.-
irrationality:20.-
larch:20.-
mastodon:20.-
miscellany:20.-
misdiagnosed:20.-
neoprene:20.-
nightgown:20.-
nightshade:20.-
nodal:20.-
nonzero:20.-
nosey:20.-
nub:20.-
nutritionally:20.-
outmoded:20.5
oxygenated:20.-
paraplegic:20.-
pettiness:20.-
peyote:20.-
plausibility:20.4
playfulness:20.-
playroom:20.-
predominance:20.-
prepayment:20.-
recalcitrant:20.-
rectification:20.-
regretful:20.-
resourcefulness:20.-
satanism:20.-
semaphore:20.-
snooty:20.-
snotty:20.-
stickler:20.-
subjunctive:20.3
tedium:20.4
thoughtfulness:20.-
toddy:20.-
toleration:20.-
topsoil:20.-
triumvirate:20.-
unimpressive:20.-
uninspiring:20.4
vellum:20.-
votive:20.-
sinew:20.- sinews
scrounge:20.- scrounging
missive:20.- missives
technocrat:20.- technocrats
skein:20.- skeins
preen:20.- preening
inheritor:20.- inheritors
recrimination:20.- recriminations
burro:20.- burros
macaw:20.- macaws
philander:20.- philandering
scriptwriter:20.- scriptwriters
endorser:20.- endorsers
impinge:20.- impinging
interloper:20.- interlopers
microsecond:20.- microseconds
suppository:20.- suppositories
redouble:20.- redoubled
untruth:20.- untruths
rumple:20.- rumpled
adulterous:20.-
aftercare:20.-
alliteration:20.-
antimony:20.-
armature:20.-
axiomatic:20.5
barbarous:20.-
bashful:20.-
bewitching:20.-
bouillon:20.-
bracts:20.-
casein:20.-
chlorinated:20.-
colloquium:20.5
coniferous:20.-
copulation:20.-
coronet:20.-
cortisone:20.-
craggy:20.-
cynically:20.4
delineation:20.-
desirous:20.-
disheveled:20.-
escapist:20.-
fain:20.-
fertilisation:20.-
festivity:20.-
freehand:20.-
granulated:20.-
grouper:20.-
hacksaw:20.-
haphazardly:20.5
headfirst:20.-
headquarter:20.-
helpfully:20.-
homeroom:20.-
hovercraft:20.-
hyperventilating:20.-
impresario:20.5
incineration:20.-
incipient:20.5
intranet:20.-
inventiveness:20.-
isolationism:20.-
ladybird:20.-
landmass:20.-
languid:20.-
loveliness:20.-
marauding:20.-
meowing:20.-
musculature:20.-
needful:20.-
noggin:20.-
nuptials:20.-
opportunism:20.-
ourself:20.-
pestle:20.-
pidgin:20.-
policewoman:20.1
polygonal:20.-
postdoc:20.-
potluck:20.-
precariously:20.-
procreate:20.-
prowler:20.-
psychosomatic:20.-
rabbinical:20.-
rawhide:20.-
rhetorically:20.5
selflessly:20.-
snafu:20.-
snugly:20.-
solemnity:20.-
spitz:20.-
studious:20.-
taupe:20.-
testy:20.-
thereupon:20.-
thievery:20.-
tourmaline:20.-
tourniquet:20.-
transposition:20.-
turnkey:20.-
unanimity:20.-
unassailable:20.-
unbounded:20.-
unceremoniously:20.-
undercarriage:20.-
unhindered:20.-
unimaginative:20.-
unquestioned:20.-
unreserved:20.-
usury:20.-
vacuous:20.-
vibrancy:20.-
cluck:20.- clucking
cutlet:20.- cutlets
entrench:20.- entrenching
decelerate:20.- decelerating
obfuscate:20.- obfuscated
panellist:20.- panellists
warder:20.- warders
gaucho:20.- gauchos
insole:20.- insoles
burgher:20.- burghers
swill:20.- swilling
croon:20.- crooning
unroll:20.- unrolled
inculcate:20.- inculcated
flavouring:20.- flavourings
infirmity:20.- infirmities
evangelize:20.- evangelizing
warmonger:20.- warmongers
roofer:20.- roofers
rumination:20.5 ruminations
libation:20.- libations
agglomeration:20.-
alternation:20.-
awesomely:20.-
ballpoint:20.-
bassoon:20.-
borer:20.-
brazenly:20.-
cantaloupe:20.-
caries:20.-
coincident:20.-
colonist:20.-
confusingly:20.-
cropper:20.-
cuneiform:20.-
cuttlefish:20.-
decanter:20.-
discouragement:20.-
discursive:20.-
dispassionate:20.-
disrepute:20.-
econometric:20.-
entomological:20.-
ephemera:20.5
expressionist:20.-
feverishly:20.2
fibreglass:20.-
gauche:20.5
gelatinous:20.-
godliness:20.-
incredulity:20.-
joyride:20.-
jubilation:20.-
larder:20.-
lasagne:20.-
listless:20.-
longitudinally:20.-
manliness:20.-
meekly:20.-
midwinter:20.-
milkman:20.-
misbehavior:20.-
motorised:20.-
muggy:20.-
multiplicative:20.-
niceties:20.-
nighthawk:20.-
peppy:20.-
phobic:20.-
polygamous:20.-
powerlessness:20.-
quinine:20.-
rapt:20.-
reappointed:20.-
reasonableness:20.-
rebus:20.-
rhodium:20.-
rosin:20.-
rubella:20.-
semiautomatic:20.-
sharpener:20.-
simian:20.-
smallish:20.-
snobbery:20.5
stapler:20.-
sterility:20.5
stonework:20.3
streptococcus:20.-
synch:20.-
teachable:20.-
telephoto:20.-
theistic:20.-
thimble:20.-
triptych:20.-
twinge:20.-
unbelief:20.-
uncharacteristically:20.-
unsweetened:20.-
validly:20.-
varicose:20.-
vaunted:20.-
vestments:20.-
visualisation:20.-
wrinkly:20.-
anklet:20.- anklets
ruminate:20.5 ruminating
benefice:20.- benefices
relearn:20.- relearning
presupposition:20.5 presuppositions
portent:20.- portents
earlobe:20.- earlobes
epigram:20.- epigrams
dither:20.4 dithering
criminologist:20.- criminologists
ornithologist:20.- ornithologists
reanimate:20.- reanimated
synthesise:20.- synthesised
apprised:20.-
baloney:20.-
banister:20.-
beautification:20.-
belladonna:20.-
bruin:20.-
canonized:20.-
cavalcade:20.-
chequered:20.-
choosy:20.-
concisely:20.-
conditionally:20.4
consummation:20.-
creditable:20.-
datum:20.-
digitization:20.-
dissonant:20.-
dreamlike:20.-
earthenware:20.-
egalitarianism:20.-
embezzling:20.-
factorial:20.-
feint:20.-
frugality:20.-
furor:20.3
glum:20.4
griddle:20.-
groundless:20.-
headboard:20.-
heterosexuality:20.-
improvisational:20.5
incubus:20.-
interlaced:20.-
intermarriage:20.-
irresistibly:20.3
jilted:20.-
legate:20.-
levitation:20.-
machiavellian:20.-
masochistic:20.-
newscaster:20.3
newsprint:20.-
ominously:20.-
ornithology:20.-
orthodontist:20.-
overgrowth:20.-
pastiche:20.-
phallus:20.-
pleasantries:20.-
polarisation:20.-
polarised:20.-
predilection:20.5
profusion:20.-
protestations:20.-
pullback:20.-
ruthlessness:20.4
sensationalism:20.-
sheathed:20.-
shortbread:20.-
sinuous:20.-
sirloin:20.-
skimp:20.-
slicer:20.-
snobby:20.-
spry:20.-
stringy:20.-
subsonic:20.-
tableware:20.-
talc:20.-
therewith:20.-
tinfoil:20.-
transfixed:20.-
turnoff:20.-
uncouth:20.-
unhurt:20.-
unleaded:20.-
unpleasantness:20.-
unrivaled:20.-
unsalted:20.-
unwed:20.-
venereal:20.-
virile:20.-
washout:20.-
whither:20.-
wildebeest:20.-
wintertime:20.-
redden:20.- reddened
loggerhead:20.- loggerheads
crinkle:20.- crinkled
kipper:20.- kippers
foist:20.- foisted
saunter:20.- sauntered
theist:20.- theists
twiddle:20.- twiddling
udder:20.- udders
assize:20.- assizes
megaton:20.- megatons
scallion:20.- scallions
fibroid:20.- fibroids
disfigure:20.- disfiguring
overstay:20.- overstayed
compartmentalize:20.- compartmentalized
nipper:20.- nippers
protozoan:20.- protozoa
bivalve:20.- bivalves
accusative:20.-
acquaint:20.-
anaemia:20.-
anesthesiology:20.-
annexe:20.-
aquamarine:20.-
astringent:20.5
attentively:20.3
azimuth:20.-
breakneck:20.-
cassia:20.-
chorale:20.-
clavicle:20.-
colourless:20.-
commutative:20.-
compaction:20.-
conformance:20.-
copywriter:20.-
cosine:20.-
countable:20.-
deejay:20.-
defecation:20.-
duplicity:20.-
effervescent:20.-
entryway:20.-
facetious:20.-
falsification:20.-
footloose:20.-
forewarned:20.-
frankness:20.-
frighteningly:20.-
frilly:20.-
grater:20.-
gruelling:20.4
hankering:20.-
helmsman:20.-
hieroglyphics:20.-
hosiery:20.-
housemaid:20.-
humorously:20.-
hydrogenated:20.-
incorrigible:20.-
irresponsibly:20.-
irreversibly:20.-
knotty:20.-
luminescence:20.-
merriment:20.-
mishandled:20.-
misshapen:20.-
moisturiser:20.-
monotheistic:20.-
niacin:20.-
nonhuman:20.-
nought:20.3
offal:20.-
oratorio:20.-
patrimony:20.-
perchance:20.-
phonetically:20.-
predestination:20.-
pumice:20.-
rancor:20.-
reactivation:20.-
rectifier:20.-
rediscovery:20.-
reinterpretation:20.-
riotous:20.-
separable:20.-
shortwave:20.-
shrubbery:20.-
softener:20.-
sooty:20.-
strictures:20.-
stylised:20.-
sublimation:20.-
sympathetically:20.-
uneasiness:20.-
unfailing:20.-
unfavorably:20.-
unknowing:20.-
unnerved:20.-
utilitarianism:20.-
walkabout:20.3
westwards:20.-
wiry:20.-
womanly:20.-
dioxin:20.- dioxins
exacerbation:20.- exacerbations
percolate:20.- percolating
lade:20.- lading
arpeggio:20.- arpeggios
complainer:20.- complainers
revitalise:20.- revitalised
particularity:20.- particularities
understate:20.- understating
accrual:20.-
adagio:20.-
aircrew:20.3
airmail:20.-
aleutian:20.-
anatomic:20.-
avarice:20.-
boastful:20.-
boney:20.-
bonito:20.-
canonization:20.-
concordance:20.-
cornstarch:20.-
disbarred:20.-
disquiet:20.-
dotty:20.-
downbeat:20.-
droopy:20.-
dunce:20.-
encamped:20.-
endearment:20.-
enthroned:20.-
errata:20.-
expository:20.-
ganymede:20.-
gerontology:20.-
getup:20.-
hardiness:20.-
hie:20.-
hulking:20.-
hypnotist:20.-
intellectualism:20.-
irreparably:20.-
isotropic:20.-
jacquard:20.-
jaunty:20.-
khakis:20.-
knave:20.-
legalisation:20.-
logbook:20.-
logistically:20.-
mange:20.-
miscalculated:20.-
monopolistic:20.-
monotheism:20.-
motorboat:20.-
nihilistic:20.-
numismatic:20.-
nunnery:20.-
ostensible:20.5
overactive:20.-
physic:20.-
pica:20.-
quarto:20.-
questioner:20.-
reconfiguration:20.-
reforestation:20.-
regretfully:20.-
remarriage:20.-
revelry:20.-
rotisserie:20.-
seductively:20.-
sheepskin:20.-
sherbet:20.-
skilfully:20.3
snobbish:20.-
soapbox:20.-
standardisation:20.-
tabulated:20.-
textural:20.-
thunderclap:20.-
trundle:20.-
uncoordinated:20.-
unsuited:20.-
vapid:20.-
wallflower:20.-
wishbone:20.-
wistfully:20.5
worshipful:20.-
digression:20.- digressions
nuzzle:20.- nuzzling
microcomputer:20.3 microcomputers
loll:20.- lolling
crumpet:20.- crumpets
silversmith:20.- silversmiths
snowdrop:20.- snowdrops
blab:20.- blabbing
speeder:20.3 speeders
unhook:20.- unhooked
aeration:20.-
akita:20.-
antiaircraft:20.3
aspartame:20.-
attractively:20.-
aviary:20.-
benediction:20.-
betrothal:20.-
bolero:20.-
breathtakingly:20.-
budgie:20.-
cardiopulmonary:20.-
chauvinism:20.-
chessboard:20.-
configurable:20.-
cookout:20.-
coterie:20.-
councilwoman:20.-
crazily:20.-
cress:20.-
damask:20.-
delimited:20.-
disenfranchisement:20.-
disorienting:20.-
dramatics:20.-
embarkation:20.-
expeditiously:20.-
fashionably:20.-
feathery:20.-
fellatio:20.-
foibles:20.-
frazzled:20.-
friendless:20.-
furtive:20.-
geologically:20.4
gynaecology:20.-
heraldry:20.-
imperceptible:20.5
industrially:20.-
innately:20.-
intuit:20.4
liveable:20.-
medulla:20.-
metatarsal:20.-
mindlessly:20.-
minx:20.-
neigh:20.-
noisily:20.2
osmotic:20.-
overstatement:20.-
paragliding:20.-
pasteurized:20.-
pinhole:20.-
polemical:20.-
predestined:20.-
radially:20.-
repentant:20.-
reprogram:20.-
romper:20.5
satiety:20.-
serfdom:20.-
sheepishly:20.-
spigot:20.-
sprightly:20.-
subjection:20.-
symmetrically:20.-
tearfully:20.-
telemarketing:20.-
tempestuous:20.-
tingly:20.-
trapdoor:20.-
tricolor:20.-
triennial:20.-
underhand:20.-
undignified:20.-
unfeasible:20.5
unintelligent:20.-
unrecorded:20.-
warthog:20.-
watercress:20.-
whelp:20.-
whitecaps:20.-
wiggly:20.-
porthole:20.- portholes
annotate:20.- annotating
drover:20.- drovers
grammarian:20.- grammarians
outflank:20.- outflanked
knitter:20.- knitters
fetter:20.- fetters
enunciate:20.- enunciated
presage:20.- presaged
alphabetic:20.-
altimeter:20.-
ameer:20.-
apocrypha:20.-
apportionment:20.-
ashen:20.-
atheistic:20.-
balsa:20.-
beady:20.-
blithe:20.-
borax:20.-
aborigine:21.2
addressee:21.2
admiringly:21.3
adverbial:21.2
agonise:21.3
anchorperson:21.3
anticancer:21.3
antipollution:21.3
antistatic:21.3
antonym:21.2
armful:21.3
astonish:21.3
aubergine:21.3
backache:21.2
bad-tempered:21.3
balky:21.3
bewilder:21.3
birdcage:21.3
brand-new:21.2
breakable:21.3
brother-in-law:21.3
burgle:21.3
cashpoint:21.2
categorisation:21.3
cd-rom:21.2
centigrade:21.3
check-in:21.2
cheerfulness:21.3
clearness:21.3
collocation:21.3
connexion:21.2
courgette:21.2
coziness:21.3
cosiness:21.3
crossly:21.3
crystallize:21.3
crystallise:21.3
cubism:21.3
cyberaddict:21.3
cybercafe:21.3
cyberpet:21.3
cyberschool:21.3
daughter-in-law:21.3
dehumanise:21.3
determiner:21.3
disorganised:21.3
dispensable:21.3
doorkeeper:21.3
duty-free:21.2
earache:21.2
easy-going:21.2
e-mail:21.0
exactness:21.3
examinee:21.3
exultant:21.3
face-to-face:21.2
familiarise:21.3
father-in-law:21.3
ferryboat:21.3
film-maker:21.2
first-floor:21.2
flexibly:21.3
full-time:21.2
furore:21.3
glacis:21.3
glamourous:21.3
glocal:21.3
good-looking:21.1
gook:21.3
gracefulness:21.3
gramme:21.1
grown-up:21.3
habitant:21.3
hairdryer:21.2
half-price:21.1
hand-held:21.2
hard-working:21.2
heart-warming:21.3
high-tech:21.3
hi-tech:21.3
hip-hop:21.1
hospitalize:21.3
hospitalise:21.3
housemaster:21.3
humanise:21.3
idolise:21.3
impermanent:21.3
impolitely:21.3
inborn:21.3
industrialize:21.3
industrialise:21.3
instal:21.2
instil:21.3
intransitive:21.3
invariable:21.3
invitingly:21.3
italicize:21.3
italicise:21.3
kilogramme:21.1
last-minute:21.3
latecomer:21.2
layabout:21.3
left-hand:21.1
long-distance:21.3
long-term:21.3
make-up:21.1
masseur:21.3
mechanize:21.3
mechanise:21.3
micrometre:21.3
middle-aged:21.2
mistrustful:21.3
mommie:21.0
moonscape:21.3
mortify:21.3
mother-in-law:21.3
mutability:21.3
mutable:21.3
mystify:21.3
netsurfer:21.3
next-door:21.2
nonprofessional:21.3
non-smoking:21.3
noticeboard:21.2
old-fashioned:21.2
outdistance:21.3
out-of-date:21.2
overbook:21.3
overemphasize:21.3
overemphasise:21.3
paperless:21.3
part-time:21.2
pawnbroker:21.3
pawnshop:21.3
penfriend:21.1
predicative:21.3
prehuman:21.3
preindustrial:21.3
prejudge:21.3
preoccupy:21.3
quarrelsome:21.3
quotable:21.3
recommendable:21.3
referent:21.3
reprove:21.3
respectably:21.3
reunify:21.2
right-hand:21.1
salesmanship:21.3
saleswoman:21.3
scholasticism:21.3
schoolchild:21.1
second-hand:21.2
seesaw:21.3
self-confidence:21.3
self-confident:21.3
self-service:21.2
semicolon:21.3
semi-final:21.3
shoplift:21.3
short-term:21.3
sister-in-law:21.3
skateboarder:21.3
skylark:21.3
smokestack:21.3
so-called:21.3
soliloquy:21.3
son-in-law:21.3
sparerib:21.3
stomachache:21.1
sundial:21.2
take-off:21.2
tatter:21.3
tortoiseshell:21.3
t-shirt:21.0
tee-shirt:21.0
unashamedly:21.3
unclearly:21.3
undreamed:21.3
uneasily:21.3
unenthusiastic:21.3
unfashionable:21.3
unimaginably:21.3
untalented:21.3
unthinkably:21.3
untrimmed:21.3
unusualness:21.3
unworldly:21.3
up-to-date:21.2
wallboard:21.3
washbowl:21.2
washing-up:21.1
wearisome:21.3
well-balanced:21.3
well-built:21.3
well-dressed:21.2
well-known:21.1
well-organized:21.3
well-organised:21.3
well-paid:21.3
windsurfing:21.2
woodcarving:21.3
wordlessly:21.3
worktable:21.3
wornout:21.3
worn-out:21.3
x-ray:21.3
self-conscious:21.4
naturalness:21.4
exhibitionist:21.4
tactfully:21.4
damply:21.4
washtub:21.4
placidly:21.4
detestable:21.4
persuasively:21.4
believably:21.4
smugly:21.4
ferociously:21.4
repellant:21.4
insightfully:21.4
self-worth:21.4
ecstatically:21.4
neglectful:21.4
conscientiously:21.4
robustly:21.4
dismally:21.4
chaotically:21.4
settee:21.4
victoriously:21.4
baldly:21.4
popularization:21.4
ceaselessly:21.4
anticlimactic:21.4
clammy:21.4
meaninglessly:21.4
provocatively:21.4
scornful:21.4
scornfully:21.4
animatedly:21.4
obscurely:21.4
tediously:21.4
rudiments:21.4
insecurely:21.4
insensitively:21.4
stressfully:21.4
chauffer:21.4
frostily:21.4
impersonally:21.4
stuffily:21.4
stuffiness:21.4
glumly:21.4
gamely:21.4
unenviable:21.4
unenviably:21.4
inclusively:21.4
unconvincingly:21.4
lethargically:21.4
disquieting:21.4
exotically:21.4
sedately:21.4
eclectically:21.4
recognizably:21.4
recognisably:21.4
unreliably:21.4
compliantly:21.4
blankness:21.4
exuberantly:21.4
dominantly:21.4
interjection:21.4
gushingly:21.4
voraciously:21.4
impish:21.4
impishly:21.4
tautly:21.4
startlingly:21.4
slackly:21.4
unwaveringly:21.4
beguilingly:21.4
blithely:21.4
wryly:21.4
poetess:21.4
sentimentally:21.4
untangled:21.4
perceptively:21.4
engross:21.4
detrimentally:21.4
eccentrically:21.4
personalisation:21.4
negligently:21.4
maternalistic:21.4
paternalistic:21.4
unsustainably:21.4
fiddly:21.4
unmusical:21.4
unmusically:21.4
fanatically:21.4
acoustically:21.4
daunt:21.4
prolifically:21.4
ludicrously:21.4
cost-effective:21.4
gruesomely:21.4
irately:21.4
docilely:21.4
fiendish:21.4
fiendishly:21.4
transfix:21.4
temperamentally:21.4
raunchily:21.4
bureaucratically:21.4
somberly:21.4
sombrely:21.4
demographically:21.4
paywall:21.4
pendulous:21.4
adjoin:21.4
wizened:21.4
folktale:21.4
hypocritically:21.4
tastebud:21.4
insubordinate:21.4
insubordinately:21.4
primitively:21.4
contextually:21.4
unscathing:21.4
chiselled:21.4
exhilarate:21.4
benignly:21.4
explosively:21.4
synthetically:21.4
lacklustre:21.4
appall:21.4
appal:21.4
appallingly:21.4
monotonously:21.4
neutralization:21.4
neutralisation:21.4
remorseless:21.4
remorsefully:21.4
remorselessly:21.4
inexcusably:21.4
digitalize:21.4
digitalise:21.4
digitalization:21.4
digitalisation:21.4
mark-up:21.4
succulently:21.4
mien:21.5
timidity:21.5
unpromising:21.5
indignantly:21.5
enthuse:21.5
belligerence:21.5
metalled:21.5
shamble:21.5
whir:21.5
disdainful:21.5
encumbrance:21.5
encumber:21.5
commensurately:21.5
callously:21.5
evokingly:21.5
equable:21.5
indulgently:21.5
laudatory:21.5
glitzy:21.5
affectation:21.5
anticlimactically:21.5
tenaciously:21.5
genomically:21.5
capacious:21.5
circumnavigate:21.5
circumnavigation:21.5
spuriously:21.5
calorific:21.5
fabulate:21.5
fabulation:21.5
octogenarian:21.5
voracity:21.5
buffoonery:21.5
domesticity:21.5
blandishment:21.5
anthropologically:21.5
carbonize:21.5
carbonise:21.5
malleability:21.5
vis-a-vis:21.5
nostalgically:21.5
methodologically:21.5
inartistic:21.5
materialization:21.5
materialisation:21.5
pervasiveness:21.5
revelatory:21.5
deficiently:21.5
delicatessen:21.5
muscle-bound:21.5
ignominious:21.5
ignominiously:21.5
euphorically:21.5
treacherously:21.5
irrelevancy:21.5
unsuspected:21.5
paralyzingly:21.5
paralysingly:21.5
decentralise:21.5
pressurization:21.5
denotation:21.5
declination:21.5
all-encompassing:21.5
side-step:21.5
crystallisation:21.5
retrospection:21.5
wordage:21.5
bauble:21.5
philanthropically:21.5
precociously:21.5
wordsmith:21.5
connote:21.5
caffeinate:21.5
recuperative:21.5
cultish:21.5
unnerve:21.5
unnervingly:21.5
demystify:21.5
demystification:21.5
proprietorial:21.5
imperceptibly:21.5
catastrophically:21.5
indolent:21.5
indolently:21.5
indolence:21.5
taste-maker:21.5
deviantly:21.5
emolument:21.5
munificence:21.5
venomously:21.5
choreographical:21.5
exaltedly:21.5
angsty:21.5
drabness:21.5
melodiously:21.5
promotable:21.5
dissemble:21.5
bereftly:21.5
solipsism:21.5
soliloquize:21.5
mutinous:21.5
mutinously:21.5
prissy:21.5
undiminishing:21.5
computerize:21.5
computerise:21.5
recumbent:21.5
mesmeric:21.5
stultify:21.5
stultifyingly:21.5
ponderous:21.5
ponderously:21.5
lassitude:21.5
antediluvian:21.5
undemonstrative:21.5
undemonstratively:21.5
menacingly:21.5
calamitous:21.5
calamitously:21.5
austerely:21.5
idiosyncrasy:21.5
idiomatic:21.5
idiomatically:21.5
kinetically:21.5
unmediated:21.5
unharried:21.5
mundanity:21.5
dubiously:21.5
interrogative:21.5
interrogatively:21.5
perversity:21.5
luridly:21.5
polysyllabic:21.5
syllabic:21.5
superfluously:21.5
ephemerality:21.5
infallibly:21.5
infallibility:21.5
deprecate:21.5
deprecatingly:21.5
revile:21.5
arcanely:21.5
porten:21.5
totemic:21.5
vestigial:21.5
vestigially:21.5
brouhaha:21.5
magnanimously:21.5
magnanimity:21.5
secularly:21.5
euphemistic:21.5
euphemistically:21.5
redundantly:21.5
disparagingly:21.5
disparagement:21.5
topographically:21.5
confabulate:21.5
confabulation:21.5
impressionistic:21.5
impressionistically:21.5
gravitationally:21.5
haughtily:21.5
enduringly:21.5
sulphuric:21.5
solitariness:21.5
proscribe:21.5
proscription:21.5
ingrate:21.5
prise:21.5
opulently:21.5
plutocrat:21.5
edify:21.5
edification:21.5
flighty:21.5
flightiness:21.5
ingratiate:21.5
ingratiating:21.5
ingratiatingly:21.5
angularity:21.5
infernally:21.5
presentational:21.5
happenstance:21.5
virginal:21.5
elephantine:21.5
commode:21.5
unobtrusively:21.5
unobtrusiveness:21.5
compellingly:21.5
hauntingly:21.5
preservationist:21.5
qualm:21.5
cloistered:21.5
patchily:21.5
resoundingly:21.5
resound:21.5
inchoate:21.5
inchoately:21.5
suffuse:21.5
totter:21.5
contemptuously:21.5
forlornly:21.5
abhorrently:21.5
emulsify:21.5
emulsification:21.5
emulsifier:21.5
laryngitis:21.5
stringently:21.5
economize:21.5
economise:21.5
cosset:21.5
misdemanour:21.5
tantalize:21.5
tantalise:21.5
tantalizingly:21.5
tantalisingly:21.5
leavening:21.5
interweave:21.5
indiscrete:21.5
telescopically:21.5
amorphously:21.5
fractious:21.5
intersperse:21.5
verisimilitude:21.5
unfeasibly:21.5
neophyte:21.5
formidably:21.5
flatout:21.5
derisive:21.5
derisively:21.5
truism:21.5
prurient:21.5
prurience:21.5
tetchy:21.5
dwarfism:21.5
rapturous:21.5
rapturously:21.5
ad-lib:21.5
acrobatically:21.5
ardor:21.5
ardour:21.5
arduously:21.5
counterproductively:21.5
ruminant:21.5
ruminative:21.5
blubbery:21.5
squirmy:21.5
floe:21.5
confrontationally:21.5
histrionic:21.5
histrionically:21.5
marketability:21.5
taciturn:21.5
taciturnity:21.5
surreptitious:21.5
punitively:21.5
self-aggrandizement:21.5
self-aggrandisement:21.5
adulterate:21.5
patronizingly:21.5
patronisingly:21.5
cogently:21.5
incongruously:21.5
incongruity:21.5
deaden:21.5
attributive:21.5
ecotourism:21.5
incise:21.5
echolocation:21.5
echolocate:21.5
ingenuous:21.5
ingenuously:21.5
hypnotherapy:21.5
remonstrate:21.5
remonstrance:21.5
unexcused:21.5
unexceptionally:21.5
unexceptional:21.5
inexorability:21.5
tranquilize:21.5
tranquilise:21.5`;
