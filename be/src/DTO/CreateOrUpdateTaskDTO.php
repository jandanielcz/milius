<?php

namespace App\DTO;

use App\Enum\Priority;
use Symfony\Component\Validator\Constraints as Assert;

readonly class CreateOrUpdateTaskDTO
{
    public function __construct(
        #[Assert\NotBlank(message: 'Title is required.')]
        #[Assert\Length(min: 6, max: 255, minMessage: 'Title is too short, at least 6 characters required.', maxMessage: 'Title cannot exceed {{ limit }} characters.')]
        public string    $title,

        public ?string   $content = null,

        #[Assert\NotNull(message: 'Priority is required.')]
        #[Assert\Type(Priority::class, message: 'Priority must be lower|normal|higher.')]
        public ?Priority $priority = null,
    ) {}
}
