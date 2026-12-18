// Run once from a standalone Apps Script in Dee's Google account.
// Creates private drafts. Only the responder links belong in the website.
function createPetForms() {
  const props = PropertiesService.getUserProperties()
  for (const key of ['inquiry', 'careers']) {
    if (props.getProperty(key)) {
      console.log(key + ' already exists. Open it in Drive.')
      continue
    }
    const booking = key === 'inquiry'
    const form = FormApp.create('Reliable Pet Sitting Services — ' +
      (booking ? 'Meet and greet & pet care inquiries' : 'Pet sitter interest'), false)
    props.setProperty(key, form.getId())
    form.setPublishingSummary(false).setLimitOneResponsePerUser(false)
      .setCollectEmail(false)
      .setDescription('Please omit keys, home access codes, financial details and ID numbers.')
      .setConfirmationMessage(booking ? 'Thank you! Dee will follow up. Your dates are not yet confirmed.' : 'Thank you for your interest in working with us.')
    const text = title => form.addTextItem().setTitle(title).setRequired(true)
    text('Your name')
    text('Email').setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
    form.addTextItem().setTitle('Phone (optional)')
    text('City or neighborhood')
    if (booking) {
      form.addCheckboxItem().setTitle('Which services interest you?').setChoiceValues(
        ['Free meet and greet','Dog walking','Drop-in visits','Vacation care','Pet transportation','Other']).setRequired(true)
      form.addTextItem().setTitle('Preferred dates and times')
      form.addParagraphTextItem().setTitle('Tell us about your pets and care needs').setRequired(true)
    } else {
      text('Availability and service area')
      form.addParagraphTextItem().setTitle('Tell us about your pet care experience').setRequired(true)
    }
    console.log(key+' — open this editor privately: '+form.getEditUrl())
  }
}

// Run separately so existing inquiry and careers forms stay untouched.
// Paste Dee's approved terms between the backticks before running.
const approvedTerms = ``

function createClientContract() {
  const props = PropertiesService.getUserProperties()
  if (props.getProperty('contract')) {
    console.log('Client contract already created. Open it in Drive to edit.')
    return
  }
  if (!approvedTerms.trim()) throw new Error('Add the approved agreement text to approvedTerms before creating the contract.')
  const f = FormApp.create('Reliable Pet Sitting Services Corp., LLC — Pet Sitting Service Contract', false)
  console.log('Private editor link ' + f.getEditUrl())
  f.setPublishingSummary(false).setLimitOneResponsePerUser(false).setCollectEmail(false)
    .setDescription('Agreement between the pet owner and Reliable Pet Sitting Services Corp., LLC. Enter care details only. Arrange keys, gate codes and alarm instructions in person. Never enter passwords, payment credentials or access codes.')
    .setConfirmationMessage('Contract received. Please confirm your visit dates and access arrangements with Dee.')
  const page = t => f.addPageBreakItem().setTitle(t)
  const short = (t, required = true) => f.addTextItem().setTitle(t).setRequired(required)
  const long = (t, required = false) => f.addParagraphTextItem().setTitle(t).setRequired(required)
  const choose = (t, options) => f.addMultipleChoiceItem().setTitle(t).setChoiceValues(options).setRequired(true)
  const check = (t, options, required = true) => f.addCheckboxItem().setTitle(t).setChoiceValues(options).setRequired(required)
  const date = t => f.addDateItem().setTitle(t).setIncludesYear(true).setRequired(true)
  short('Owner name(s)')
  short('Service address, including city and ZIP')
  short('Owner phone')
  short('Email address').setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
  short('Emergency contact and phone number')
  const pets = [], branches = []
  for (let i = 1; i <= 5; i++) {
    const prefix = 'Pet ' + i + ' — '
    pets.push(page('Pet ' + i))
    short(prefix + 'name')
    short(prefix + 'age')
    short(prefix + 'sex')
    short(prefix + 'species')
    short(prefix + 'breed and color')
    choose(prefix + 'any history of biting people or animals?', ['Yes','No','Unknown'])
    long(prefix + 'feeding schedule and portions', true)
    long(prefix + 'medications, doses and times (write None if none)', true)
    if (i < 5) branches.push(f.addMultipleChoiceItem().setTitle('Add another pet after pet ' + i + '?').setRequired(true))
    else long('For additional pets, include the same details for each, including bite history, meals and medications.')
  }
  const vet = page('Veterinary care and emergency authorization')
  branches.forEach((q, i) => q.setChoices([q.createChoice('Yes', pets[i+1]), q.createChoice('No', vet)]))
  short('Veterinary clinic and phone number')
  check('Emergency veterinary authorization', ['I authorize Reliable Pet Sitting Services Corp., LLC to seek emergency veterinary treatment for my pets on my behalf. I accept responsibility for all veterinary costs.'])
  short('Owner’s typed signature for veterinary authorization')
  date('Authorization date')
  page('Daily care')
  for (const t of ['Food and bowl locations','Leashes, toys and treats','Waste disposal','Litter box location','Accident cleanup supplies','Hot weather and storm instructions']) long(t)
  choose('Is the home or yard secured?', ['Yes','No','Not applicable'])
  page('Home access and payment').setHelpText('Discuss codes and alarm operation in person. Omit all access credentials and financial account details.')
  check('Access arrangements to discuss with Dee', ['Gate','Alarm','Key handoff','Other'], false)
  short('Who else has access to the property? Write None if nobody else does.')
  choose('Key preference', ['Leave with Dee for future visits','Return after the final visit','No keys'])
  check('Keys supplied', ['House','Gate','Garage','Mailbox'], false)
  choose('Have you tested the keys?', ['Yes','No','No keys'])
  check('Preferred payment methods', ['Cash','Check','Credit card','Zelle','Apple Pay'])
  page('Terms and conditions')
  f.addSectionHeaderItem().setTitle('Service agreement').setHelpText(approvedTerms.trim())
  check('Owner agreement', ['I have read and agree to the terms and conditions above.'])
  short('Owner’s printed name')
  short('Type your full name to sign the service agreement')
  date('Signature date')
  props.setProperty('contract', f.getId())
}
