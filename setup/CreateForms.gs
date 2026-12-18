// Run once from a standalone Apps Script in Dee's Google account.
// Creates private drafts. Only the two responder links belong in the website.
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
