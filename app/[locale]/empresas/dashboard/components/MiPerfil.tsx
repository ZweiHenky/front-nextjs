'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Building2, Plus, X } from 'lucide-react'

export default function CreateJob() {
  const [formData, setFormData] = useState({
    general_info: {
      basic_info: {
        title: '',
        description: '',
        experience_years: 0,
        slots: 1,
        skills: [] as string[],
        requirements: '',
        department_id: '',
        education_type_id: '',
        department_profile_id: '',
      },
      location: {
        work_modality: '',
        address: {
          country: '',
          city: '',
          state: '',
          postal_code: '',
          address: '',
        },
        location_id: '',
      },
      contract_info: {
        occupation: '',
        salary_periodicity: '',
        salary_min: { amount: 0, currency: 'MXN' },
        salary_max: { amount: 0, currency: 'MXN' },
        contract_type_id: '',
      },
      management: {
        external_id: 'test',
      },
      custom_fields: [
        {
          type: 'single_choice',
          value: 'Axity',
          question_id: '652e9d7209513732220e8a22',
        },
        {
          type: 'multiple_choice',
          value: ['S1_Enero'],
          question_id: '65df3d3df2c6dbbbce09c862',
        },
        {
          type: 'multiple_choice',
          question_id: '652ec1f41f1ba29a2b03b519',
          value: ['Jocelyn Michel Hernández Hernández'],
        },
        {
          type: 'multiple_choice',
          question_id: '652ebdd42e9eaf0cf50c1db2',
          value: ['Jocelyn Jimenez'],
        },
      ],
    },
    apply_form: {
      preferences: {
        email_visibility: 'required',
        linkedin_url_visibility: 'required',
        phone_visibility: 'required',
        cover_letter_visibility: 'required',
        cv_visibility: 'required',
        picture_visibility: 'required',
        location_visibility: 'optional',
        gender_visibility: 'hidden',
        birthday_visibility: 'hidden',
      },
      config: {
        display_on_careers: false,
        show_location: true,
        show_salary: true,
        show_contract_type: false,
        show_sharing_bar: false,
        show_minimum_education: true,
      },
      applies_until: '',
    },
    id: 2,
  })

  const [skill, setSkill] = useState('')

  const addSkill = () => {
    if (skill.trim()) {
      setFormData(prev => ({
        ...prev,
        general_info: {
          ...prev.general_info,
          basic_info: {
            ...prev.general_info.basic_info,
            skills: [...prev.general_info.basic_info.skills, skill.trim()],
          },
        },
      }))
      setSkill('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      general_info: {
        ...prev.general_info,
        basic_info: {
          ...prev.general_info.basic_info,
          skills: prev.general_info.basic_info.skills.filter(s => s !== skillToRemove),
        },
      },
    }))
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      general_info: {
        ...prev.general_info,
        basic_info: {
          ...prev.general_info.basic_info,
          [field]: value,
        },
      },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/jobs/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await res.json()
      console.log('Respuesta API:', result)
    } catch (error) {
      console.error('Error al enviar:', error)
    }
  }

  useEffect(() => {
    console.log('Formulario actual:', formData)
  }, [formData])

  return (
    <div className="min-h-screen bg-slate-800 text-white px-8 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <form onSubmit={handleSubmit}>
          <Card className="bg-slate-700 border border-slate-600">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-5 w-5 text-orange-500" />
                <span>Información Básica</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Título Profesional</Label>
                <Input
                  placeholder="Senior PHP Backend Developer"
                  value={formData.general_info.basic_info.title}
                  onChange={e => handleChange('title', e.target.value)}
                  className="bg-slate-600 border-slate-500 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea
                  placeholder="Describe el puesto..."
                  value={formData.general_info.basic_info.description}
                  onChange={e => handleChange('description', e.target.value)}
                  className="bg-slate-600 border-slate-500 text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Años de experiencia</Label>
                  <Input
                    type="number"
                    value={formData.general_info.basic_info.experience_years}
                    onChange={e => handleChange('experience_years', parseInt(e.target.value))}
                    className="bg-slate-600 border-slate-500 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Número de vacantes</Label>
                  <Input
                    type="number"
                    value={formData.general_info.basic_info.slots}
                    onChange={e => handleChange('slots', parseInt(e.target.value))}
                    className="bg-slate-600 border-slate-500 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Agregar skill"
                    value={skill}
                    onChange={e => setSkill(e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                  />
                  <Button type="button" onClick={addSkill} className="bg-orange-500 hover:bg-orange-600">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {formData.general_info.basic_info.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.general_info.basic_info.skills.map((s, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-slate-600 text-white hover:bg-slate-500 cursor-pointer"
                        onClick={() => removeSkill(s)}
                      >
                        {s}
                        <X className="h-3 w-3 ml-1" />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Requisitos</Label>
                <Textarea
                  placeholder="Describe los requisitos..."
                  value={formData.general_info.basic_info.requirements}
                  onChange={e => handleChange('requirements', e.target.value)}
                  className="bg-slate-600 border-slate-500 text-white"
                />
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 py-3 text-lg">
              Publicar Vacante
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
